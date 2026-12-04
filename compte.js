/* ================= Comptes (Supabase) =================
   Remplace les fonctions de Claude (window.claude.use) par Supabase :
   - écran de connexion / inscription (e-mail + mot de passe)
   - 'user' : qui est connecté, pseudos des autres, rôle (admin / élève)
   - 'db'   : progression perso (table progression) + données partagées (table partage)
   Le reste du site ne change pas. */
(function(){
  'use strict';
  var SB_URL = 'https://jljpvbourtzyaphzqvdw.supabase.co';
  var SB_KEY = 'sb_publishable_xuSrW3nyDikIufU1swzWXA_EJsSz4Br';
  var sb = null, session = null, profil = null, readyRes, ready = new Promise(function(r){ readyRes = r; });
  var nameCache = {};

  /* ---------- petits outils ---------- */
  function el(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function hue(id){ var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360; return h; }
  function couleur(id){ return 'hsl(' + hue(id || 'x') + ',65%,55%)'; }
  function avatar(nom, id){
    var l = (nom || '?').trim().charAt(0).toUpperCase() || '?';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="' + couleur(id) + '"/><text x="32" y="43" font-size="30" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-weight="700" fill="#111">' + l.replace(/[<&>"]/g, '') + '</text></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  function erreurFr(m){
    m = String(m || '');
    if (/Invalid login credentials/i.test(m)) return 'E-mail ou mot de passe incorrect.';
    if (/already registered|already exists/i.test(m)) return 'Un compte existe déjà avec cet e-mail : connecte-toi.';
    if (/Password should be at least/i.test(m)) return 'Mot de passe trop court (6 caractères minimum).';
    if (/valid email|invalid email|Unable to validate email/i.test(m)) return 'Adresse e-mail invalide.';
    if (/rate limit|too many/i.test(m)) return 'Trop d\'essais : attends quelques minutes.';
    if (/Failed to fetch|NetworkError/i.test(m)) return 'Pas de connexion internet.';
    if (/provider is not enabled|Unsupported provider/i.test(m)) return 'La connexion Google n\'est pas encore activée : utilise ton e-mail pour l\'instant.';
    return 'Erreur : ' + m;
  }

  /* ---------- écran de connexion ---------- */
  var CSS = '#cpt{position:fixed;inset:0;z-index:300;display:grid;place-items:center;padding:20px;background:#07080B url(img/fond-flou.jpg) center/cover no-repeat;font-family:"IBM Plex Sans",system-ui,"Segoe UI",sans-serif;color:#E7EBF1}' +
    '#cpt::before{content:"";position:absolute;inset:0;background:rgba(5,7,10,.45)}' +
    '#cpt .box{position:relative;width:min(400px,100%);padding:28px 26px 22px;border-radius:26px;background:rgba(13,17,24,.94);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 30px 70px -20px rgba(0,0,0,.9);display:flex;flex-direction:column;gap:12px}' +
    '#cpt .logo{display:flex;align-items:center;gap:10px}#cpt .logo b{font-family:"Chakra Petch","Segoe UI",sans-serif;font-size:20px}#cpt .logo small{display:block;font-size:12px;color:#A3ABB8}' +
    '#cpt .logo span{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(145deg,#FF8A3D,#B8200F);font-size:22px}' +
    '#cpt h1{margin:6px 0 0;font-family:"Chakra Petch","Segoe UI",sans-serif;font-size:24px}' +
    '#cpt .tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:4px;border-radius:14px;background:rgba(255,255,255,.06)}' +
    '#cpt .tabs button{height:38px;border:0;border-radius:10px;background:none;color:#A3ABB8;font:inherit;font-weight:700;cursor:pointer}#cpt .tabs button.on{background:#FF6A1A;color:#111}' +
    '#cpt label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:#A3ABB8}' +
    '#cpt input{height:46px;padding:0 14px;border-radius:12px;border:1.5px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#E7EBF1;font:inherit;font-size:16px}' +
    '#cpt input:focus{outline:none;border-color:#FF6A1A;box-shadow:0 0 0 3px rgba(255,106,26,.25)}' +
    '#cpt .go{height:48px;border:0;border-radius:999px;background:linear-gradient(145deg,#FF8A3D,#FF6A1A);color:#111;font:inherit;font-size:16px;font-weight:800;cursor:pointer;margin-top:4px}#cpt .go:disabled{opacity:.6;cursor:wait}' +
    '#cpt .err{margin:0;padding:10px 12px;border-radius:12px;font-size:13px;background:rgba(255,107,107,.14);border:1px solid rgba(255,107,107,.45);color:#FFB3B3}#cpt .err[hidden]{display:none}' +
    '#cpt .ok{margin:0;padding:10px 12px;border-radius:12px;font-size:13px;background:rgba(79,214,122,.12);border:1px solid rgba(79,214,122,.4);color:#9FEBB8}#cpt .ok[hidden]{display:none}' +
    '#cpt .note{margin:0;font-size:12px;color:#A3ABB8;text-align:center}#cpt .lien{background:none;border:0;color:#FFB070;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline;padding:0}' +
    '#cpt [hidden]{display:none!important}' +
    '#cpt .gg{display:flex;align-items:center;justify-content:center;gap:10px;height:48px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:#fff;color:#1f1f1f;font:inherit;font-size:15px;font-weight:700;cursor:pointer}#cpt .gg:hover{background:#f1f3f4}#cpt .gg:disabled{opacity:.6;cursor:wait}' +
    '#cpt .ou{display:flex;align-items:center;gap:10px;margin:0;font-size:12px;color:#A3ABB8}#cpt .ou::before,#cpt .ou::after{content:"";flex:1;height:1px;background:rgba(255,255,255,.15)}';

  function ecranConnexion(msgErr){
    if (document.getElementById('cpt')) return;
    if (!document.getElementById('cpt-css')) { var st = el('style'); st.id = 'cpt-css'; st.textContent = CSS; document.head.appendChild(st); }
    var mode = 'login';
    var w = el('div'); w.id = 'cpt'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'cpt-t');
    var box = el('form', 'box'); box.noValidate = true;
    var logo = el('div', 'logo'); logo.appendChild(el('span', null, '⚡')); var lt = el('div'); lt.appendChild(el('b', null, 'Révisions BTS')); lt.appendChild(el('small', null, 'Électrotechnique')); logo.appendChild(lt); box.appendChild(logo);
    var h = el('h1', null, 'Connexion'); h.id = 'cpt-t'; box.appendChild(h);
    var gg = el('button', 'gg'); gg.type = 'button';
    gg.innerHTML = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg><span>Continuer avec Google</span>';
    box.appendChild(gg);
    box.appendChild(el('p', 'ou', 'ou avec ton e-mail'));
    var tabs = el('div', 'tabs'); var b1 = el('button', 'on', 'Se connecter'); b1.type = 'button'; var b2 = el('button', null, 'Créer un compte'); b2.type = 'button'; tabs.appendChild(b1); tabs.appendChild(b2); box.appendChild(tabs);
    function champ(lab, type, id, ac){ var l = el('label', null, lab); var i = document.createElement('input'); i.type = type; i.id = id; i.autocomplete = ac; l.appendChild(i); box.appendChild(l); return { l: l, i: i }; }
    var ps = champ('Prénom (affiché aux autres)', 'text', 'cpt-pseudo', 'given-name'); ps.i.maxLength = 30; ps.l.hidden = true;
    var em = champ('E-mail', 'email', 'cpt-mail', 'email');
    var pw = champ('Mot de passe', 'password', 'cpt-pass', 'current-password');
    var err = el('p', 'err'); err.setAttribute('role', 'alert'); err.hidden = !msgErr; if (msgErr) err.textContent = msgErr; box.appendChild(err);
    var ok = el('p', 'ok'); ok.setAttribute('role', 'status'); ok.hidden = true; box.appendChild(ok);
    var go = el('button', 'go', 'Se connecter'); go.type = 'submit'; box.appendChild(go);
    var oubli = el('button', 'lien', 'Mot de passe oublié ?'); oubli.type = 'button'; var pn = el('p', 'note'); pn.appendChild(oubli); box.appendChild(pn);
    box.appendChild(el('p', 'note', 'Les cours sont communs. Tes notes, ton calendrier et tes cartes ne sont visibles que par toi.'));
    w.appendChild(box); document.body.appendChild(w);
    function setMode(m){
      mode = m; b1.classList.toggle('on', m === 'login'); b2.classList.toggle('on', m === 'signup');
      ps.l.hidden = m !== 'signup'; h.textContent = m === 'signup' ? 'Créer ton compte' : 'Connexion';
      go.textContent = m === 'signup' ? 'Créer mon compte' : 'Se connecter';
      pw.i.autocomplete = m === 'signup' ? 'new-password' : 'current-password';
      pw.l.firstChild.textContent = m === 'signup' ? 'Mot de passe (6 caractères minimum)' : 'Mot de passe';
      err.hidden = true; ok.hidden = true; pn.hidden = m === 'signup';
      (m === 'signup' ? ps.i : em.i).focus();
    }
    gg.addEventListener('click', async function(){
      gg.disabled = true; err.hidden = true;
      try {
        var r = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
        if (r && r.error) { gg.disabled = false; fail(erreurFr(r.error.message)); }
      } catch(x) { gg.disabled = false; fail(erreurFr(x.message)); }
    });
    b1.addEventListener('click', function(){ setMode('login'); });
    b2.addEventListener('click', function(){ setMode('signup'); });
    function fail(m){ err.textContent = m; err.hidden = false; ok.hidden = true; go.disabled = false; }
    oubli.addEventListener('click', async function(){
      var mail = em.i.value.trim();
      if (!mail) { fail('Écris d\'abord ton e-mail, puis clique à nouveau sur « Mot de passe oublié ? ».'); em.i.focus(); return; }
      try {
        var r = await sb.auth.resetPasswordForEmail(mail, { redirectTo: location.origin + location.pathname });
        if (r.error) return fail(erreurFr(r.error.message));
        err.hidden = true; ok.textContent = 'Si un compte existe, un e-mail de réinitialisation vient d\'être envoyé. Sinon, demande à Gaétan.'; ok.hidden = false;
      } catch(e) { fail(erreurFr(e.message)); }
    });
    box.addEventListener('submit', async function(e){
      e.preventDefault();
      var mail = em.i.value.trim(), pass = pw.i.value, pseudo = ps.i.value.trim();
      if (mode === 'signup' && !pseudo) return fail('Écris ton prénom.');
      if (!mail || !pass) return fail('Remplis l\'e-mail et le mot de passe.');
      go.disabled = true; err.hidden = true;
      try {
        var r = mode === 'signup'
          ? await sb.auth.signUp({ email: mail, password: pass, options: { data: { pseudo: pseudo } } })
          : await sb.auth.signInWithPassword({ email: mail, password: pass });
        if (r.error) return fail(erreurFr(r.error.message));
        if (!r.data.session) { go.disabled = false; err.hidden = true; ok.textContent = 'Compte créé ! Vérifie tes e-mails pour le confirmer, puis connecte-toi.'; ok.hidden = false; setMode('login'); return; }
      } catch(x) { fail(erreurFr(x.message)); }
    });
    setTimeout(function(){ em.i.focus(); }, 50);
  }
  function ecranNouveauMdp(){
    ecranConnexion();
    var w = document.getElementById('cpt'); if (!w) return;
    var box = w.querySelector('form'); box.innerHTML = '';
    box.appendChild(el('h1', null, 'Nouveau mot de passe'));
    var l = el('label', null, 'Choisis un nouveau mot de passe (6 caractères minimum)'); var i = document.createElement('input'); i.type = 'password'; i.autocomplete = 'new-password'; l.appendChild(i); box.appendChild(l);
    var err = el('p', 'err'); err.hidden = true; box.appendChild(err);
    var go = el('button', 'go', 'Enregistrer'); go.type = 'submit'; box.appendChild(go);
    box.onsubmit = async function(e){
      e.preventDefault(); go.disabled = true;
      var r = await sb.auth.updateUser({ password: i.value });
      if (r.error) { err.textContent = erreurFr(r.error.message); err.hidden = false; go.disabled = false; return; }
      location.reload();
    };
    i.focus();
  }

  /* ---------- profil ---------- */
  async function chargerProfil(){
    var uid = session.user.id;
    var r = await sb.from('profils').select('id,pseudo,role').eq('id', uid).maybeSingle();
    profil = r.data || { id: uid, pseudo: (session.user.user_metadata && session.user.user_metadata.pseudo) || (session.user.email || '').split('@')[0], role: 'eleve' };
    nameCache[uid] = profil.pseudo || '';
  }

  /* ---------- namespace 'user' ---------- */
  var USER = {
    id: async function(){ return session ? session.user.id : null; },
    isOwner: async function(){ return !!profil && profil.role === 'admin'; },
    canEdit: async function(){ return !!profil && profil.role === 'admin'; },
    can: async function(k){ if (k === 'data.write') return true; if (k === 'assets.write' || k === 'files.write' || k === 'people.add') return false; return false; },
    name: async function(){ return profil ? (profil.pseudo || '') : ''; },
    me: async function(){
      var id = session ? session.user.id : null, nom = profil ? (profil.pseudo || '') : '';
      return { id: id, name: nom, avatarUrl: avatar(nom, id), color: couleur(id), email: session ? session.user.email : null, isOwner: !!profil && profil.role === 'admin', canEdit: !!profil && profil.role === 'admin' };
    },
    profiles: async function(ids){
      ids = [].concat(ids || []).filter(function(x){ return typeof x === 'string' && x; });
      var need = ids.filter(function(id){ return !(id in nameCache) && /^[0-9a-f-]{36}$/i.test(id); });
      if (need.length) {
        try { var r = await sb.from('profils').select('id,pseudo').in('id', need); (r.data || []).forEach(function(p){ nameCache[p.id] = p.pseudo || ''; }); } catch(e) {}
        need.forEach(function(id){ if (!(id in nameCache)) nameCache[id] = ''; });
      }
      var o = {};
      ids.forEach(function(id){ var n = nameCache[id] || ''; o[id] = { id: id, name: n, avatarUrl: avatar(n, id), color: couleur(id), email: null, isMe: !!session && id === session.user.id, guest: false }; });
      return o;
    },
    search: async function(){ return []; },
    deconnexion: async function(){
      // ordinateur partagé : on efface la copie locale (tout est déjà sauvegardé en ligne)
      try { ['bts-revisions-progression-v1', 'bts-revisions-progression-v1-owner', 'bts-revisions-progression-v1-attente', 'bts-derniere-notion'].forEach(function(k){ localStorage.removeItem(k); }); sessionStorage.removeItem('btsid-vu'); } catch(e) {}
      try { await sb.auth.signOut(); } catch(e) {}
      location.reload();
    }
  };

  /* ---------- namespace 'db' ---------- */
  function snapDoc(id, data){ return { id: id, exists: !!data, data: function(){ return data || undefined; }, metadata: { fromCache: false, hasPendingWrites: false } }; }
  function isPerso(path){ var p = path.split('/'); return p[0] === 'data' && p[1] === 'users' && p.length === 4; }
  function docRef(path){
    var p = path.split('/'), id = p[p.length - 1];
    if (isPerso(path)) {
      return {
        id: id, path: path,
        get: async function(){
          var r = await sb.from('progression').select('data').eq('user_id', session.user.id).maybeSingle();
          if (r.error) throw r.error;
          var d = r.data && r.data.data; return snapDoc(id, d && Object.keys(d).length ? d : null);
        },
        set: async function(data){
          var r = await sb.from('progression').upsert({ user_id: session.user.id, data: data, maj: new Date().toISOString() });
          if (r.error) throw r.error;
        },
        update: async function(data){ var s = await this.get(); await this.set(Object.assign({}, s.data() || {}, data)); },
        delete: async function(){ await sb.from('progression').delete().eq('user_id', session.user.id); },
        onSnapshot: function(next){ this.get().then(next).catch(function(){}); return function(){}; }
      };
    }
    var col = p.slice(0, -1).join('/');
    return {
      id: id, path: path,
      get: async function(){
        var r = await sb.from('partage').select('data').eq('collection', col).eq('id', id).maybeSingle();
        if (r.error) throw r.error; return snapDoc(id, r.data ? r.data.data : null);
      },
      set: async function(data){
        var r = await sb.from('partage').upsert({ collection: col, id: id, data: data, maj: new Date().toISOString() });
        if (r.error) throw r.error; bump(col);
      },
      update: async function(data){ var s = await this.get(); if (!s.exists) throw { code: 'invalid_argument' }; await this.set(Object.assign({}, s.data(), data)); },
      delete: async function(){ var r = await sb.from('partage').delete().eq('collection', col).eq('id', id); if (r.error) throw r.error; bump(col); },
      onSnapshot: function(next){ this.get().then(next).catch(function(){}); return function(){}; },
      collection: function(sub){ return colRef(path + '/' + sub); }
    };
  }
  var listeners = {};
  function bump(col){ (listeners[col] || []).forEach(function(f){ f(); }); }
  function colRef(col){
    async function get(){
      var r = await sb.from('partage').select('id,data').eq('collection', col).limit(1000);
      if (r.error) throw r.error;
      var docs = (r.data || []).map(function(x){ return snapDoc(x.id, x.data); });
      return { docs: docs, size: docs.length, empty: !docs.length, docChanges: function(){ return []; }, metadata: { fromCache: false, hasPendingWrites: false } };
    }
    return {
      path: col, get: get,
      doc: function(id){ return docRef(col + '/' + (id || ('d' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)))); },
      add: async function(data){ var d = this.doc(); await d.set(data); return d; },
      where: function(){ return this; }, orderBy: function(){ return this; }, limit: function(){ return this; },
      onSnapshot: function(next, err){
        var stop = false, run = function(){ if (!stop && !document.hidden) get().then(function(s){ if (!stop) next(s); }).catch(function(e){ if (err) err(e); }); };
        (listeners[col] = listeners[col] || []).push(run);
        run(); var t = setInterval(run, 30000);
        return function(){ stop = true; clearInterval(t); };
      }
    };
  }
  var DB = { doc: docRef, collection: colRef };

  /* ---------- window.claude ---------- */
  window.claude = {
    use: async function(name){
      if (name !== 'user' && name !== 'db') return null;   // pas d'upload ni d'IA hors de Claude
      var ok = await ready;
      if (!ok) return null;
      return name === 'user' ? USER : DB;
    }
  };
  window.BTSCOMPTE = { sb: function(){ return sb; }, deconnexion: USER.deconnexion };

  /* ---------- appli installable + hors connexion ---------- */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  }
  var installEvt = null;
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); installEvt = e; });
  window.addEventListener('appinstalled', function(){ installEvt = null; });
  window.BTSINSTALL = {
    installee: function(){ return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; },
    ios: function(){ return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); },
    possible: function(){ return !this.installee(); },
    lancer: async function(){
      if (installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch(e) {} installEvt = null; return 'ok'; }
      if (this.ios()) return 'ios';
      return /android/i.test(navigator.userAgent) ? 'android' : 'pc';
    }
  };
  function pastilleHorsLigne(){
    if (document.getElementById('hl-pill')) return;
    var st = el('style'); st.textContent = '#hl-pill{position:fixed;z-index:250;left:50%;top:10px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:calc(100vw - 24px);padding:8px 14px;border-radius:999px;background:rgba(13,17,24,.96);border:1px solid rgba(255,181,71,.55);color:#FFD9A0;font:600 13px/1.3 system-ui,"Segoe UI",sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.8)}';
    document.head.appendChild(st);
    var p = el('div', null, '📴 Hors connexion : tu révises avec la copie de ton appareil. Tout sera synchronisé au retour d\'internet.'); p.id = 'hl-pill'; p.setAttribute('role', 'status');
    document.body.appendChild(p);
  }
  function modeHorsLigne(){
    window.BTS_HORS_LIGNE = true;
    readyRes(false);
    var go = function(){ pastilleHorsLigne(); };
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
    window.addEventListener('online', function(){ setTimeout(function(){ location.reload(); }, 800); });
  }

  /* ---------- démarrage ---------- */
  async function demarrer(){
    if (!navigator.onLine) { modeHorsLigne(); return; }
    if (!window.supabase || !window.supabase.createClient) { modeHorsLigne(); return; }
    sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } });
    var resolu = false;
    sb.auth.onAuthStateChange(function(ev, s){
      if (ev === 'PASSWORD_RECOVERY') { session = s; ecranNouveauMdp(); return; }
      if (ev === 'SIGNED_IN' && !resolu && s) {
        session = s; resolu = true;
        // connexion depuis l'écran : on recharge pour démarrer proprement avec ce compte
        if (document.getElementById('cpt')) { location.reload(); return; }
        chargerProfil().catch(function(){}).then(function(){ readyRes(true); });
      }
      if (ev === 'SIGNED_OUT' && resolu) location.reload();
    });
    try {
      var r = await sb.auth.getSession();
      if (r.data && r.data.session && !resolu) {
        session = r.data.session; resolu = true;
        try { await chargerProfil(); } catch(e) {}
        readyRes(true);
      } else if (!resolu) {
        if (document.body) ecranConnexion(); else document.addEventListener('DOMContentLoaded', function(){ ecranConnexion(); });
      }
    } catch(e) {
      if (document.body) ecranConnexion('Connexion au serveur impossible. Vérifie ta connexion internet.'); else document.addEventListener('DOMContentLoaded', function(){ ecranConnexion('Connexion au serveur impossible.'); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();

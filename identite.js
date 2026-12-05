/* ================= Identification (compte du site, Supabase) =================
   Modèle C : écran d'accueil à l'ouverture + Modèle B : profil en bas de la barre latérale.
   Les droits réels sont fixés par le menu « Partager » (Propriétaire / Éditeur / Observateur) :
   ce fichier ne fait que les afficher et adapter le site (dépôt → lien Drive pour un Observateur). */
(function(){
  'use strict';
  (function(){ var st = document.createElement('style'); st.id = 'btsid-css'; st.textContent = ".idav{position:relative;width:34px;height:34px;border-radius:50%;flex:none;overflow:hidden;background:var(--ac,#FF7A2F);box-shadow:0 0 0 2px rgba(255,255,255,.2),0 0 16px -4px var(--ac,#FF7A2F)}\n.idav img{width:100%;height:100%;object-fit:cover;display:block}\n.idav.big{width:84px;height:84px;box-shadow:0 0 0 3px rgba(255,255,255,.22),0 0 40px -6px var(--ac,#FF7A2F)}\n.idb{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;border:1px solid}\n.idb.own{color:#FFD46B;background:rgba(255,196,60,.14);border-color:rgba(255,196,60,.45)}\n.idb.edi{color:#8EC5FF;background:rgba(80,160,255,.14);border-color:rgba(80,160,255,.45)}\n.idb.obs{color:#C9D1DC;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.25)}\n.idb.lg{height:32px;padding:0 16px;font-size:15px}\n/* \u00e9cran d'accueil */\n.idwel{position:fixed;inset:0;z-index:150;display:grid;place-items:center;padding:20px;background:rgba(4,6,9,.6);opacity:0;transition:opacity .35s ease}\n.idwel.on{opacity:1}\n.idwel.off{opacity:0;transition-duration:.32s}\n.idwel-c{width:min(460px,100%);padding:30px 28px 22px;border-radius:30px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;\n  background:linear-gradient(160deg,rgba(255,122,47,.24),rgba(13,17,24,.95) 55%);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 30px 70px -20px rgba(0,0,0,.9);\n  transform:translate3d(0,18px,0) scale(.94);opacity:0;transition:transform .55s cubic-bezier(.34,1.45,.5,1),opacity .35s ease}\n.idwel.on .idwel-c{transform:none;opacity:1}\n.idwel.off .idwel-c{transform:translate3d(0,-10px,0) scale(.97);opacity:0;transition:transform .3s ease,opacity .25s ease}\n.idwel-c h1{font-size:30px;margin:0}\n.idwel-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;margin:6px 0 4px}\n.idwel-g div{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:13px;font-weight:600;text-align:left}\n.idwel-g span{flex:1}\n.idwel-g i{font-style:normal;font-weight:800;font-size:12px;white-space:nowrap}\n.idwel-g .y i{color:var(--ok,#4FD67A)}\n.idwel-g .n{opacity:.7}\n.idwel-g .n i{color:var(--muted,#A3ABB8)}\n.idwel-c .btn{min-width:180px;justify-content:center}\n.idwel-s{margin:0;font-size:12px;color:var(--muted,#A3ABB8)}\n/* profil dans la barre lat\u00e9rale */\n.idrail{display:none}\n@media (max-width:899px){\n  .idrail{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:54px;min-width:54px;padding:4px 6px;border:0;border-radius:22px;background:none;color:#E1E5EB;font:inherit;cursor:pointer;flex:none;position:relative;z-index:1}\n  .idrail .idav{width:26px;height:26px}\n  .idrail .lab{display:block;max-width:58px}\n  .idrail .lab b{display:block;font-size:11px;font-weight:600;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n  .idrail .lab small{display:none}\n  .idrail[aria-expanded=true]{background:rgba(255,255,255,.12)}\n  .rail:has(#idrail) a{min-width:62px !important;padding:4px 7px !important}\n  .idpop{width:min(310px,calc(100vw - 16px));transform:translate3d(0,10px,0) scale(.96);transform-origin:center bottom}\n}\n@media (min-width:900px){\n  .idrail{display:flex;align-items:center;gap:14px;width:100%;height:56px;min-height:56px;margin-top:auto;padding:0 0 0 7px;border:0;border-top:1px solid rgba(255,255,255,.12);border-radius:0 0 24px 24px;background:none;color:inherit;font:inherit;cursor:pointer;text-align:left;flex:none;position:relative;z-index:1}\n  .idrail:hover .idav{box-shadow:0 0 0 2px rgba(255,255,255,.45),0 0 18px -2px var(--ac,#FF7A2F)}\n  .idrail .lab{display:flex;flex-direction:column;line-height:1.15;min-width:0}\n  .idrail .lab b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n  .idrail .lab small{font-size:11px;font-weight:700;white-space:nowrap}\n  .idrail .lab small.own{color:#FFD46B}.idrail .lab small.edi{color:#8EC5FF}.idrail .lab small.obs{color:#C9D1DC}\n}\n.idpop{position:fixed;z-index:120;width:310px;padding:16px;border-radius:20px;background:rgba(13,17,24,.96);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 24px 50px -20px rgba(0,0,0,.9);\n  opacity:0;transform:translate3d(-10px,0,0) scale(.96);transform-origin:left bottom;transition:opacity .22s ease,transform .4s cubic-bezier(.34,1.45,.5,1)}\n.idpop.on{opacity:1;transform:none}\n.idpop-h{display:flex;gap:12px;align-items:center;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.1)}\n.idpop-h b{display:block;font-family:var(--font-display);font-size:17px}\n.idpop-h span{font-size:12px;color:var(--muted,#A3ABB8)}\n.idpop-r{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 8px;font-size:13px;color:var(--muted,#A3ABB8)}\n.idlist{list-style:none;margin:0;padding:0;display:grid;gap:6px}\n.idlist li{display:flex;gap:8px;font-size:13px;line-height:1.35;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.04)}\n.idlist li.n{color:var(--muted,#A3ABB8)}\n.idlist b{flex:none}\n.idpop-n{margin:12px 0 0;padding:10px 12px;border-radius:12px;font-size:12.5px;line-height:1.4;color:#FFC79A;background:rgba(255,122,47,.10);border:1px solid rgba(255,122,47,.3)}\n.idlink{display:block;margin-top:12px;padding:10px 12px;border-radius:12px;font-size:13px;font-weight:700;color:#8EC5FF;background:rgba(80,160,255,.12);border:1px solid rgba(80,160,255,.35);text-decoration:none}button.idlink{width:100%;text-align:left;font-family:inherit;cursor:pointer}\n/* Observateur : d\u00e9p\u00f4t */\n.obs-box{margin-top:14px;padding:14px;border-radius:16px;background:rgba(255,255,255,.05);border:1px dashed rgba(255,255,255,.25)}\n.obs-t{margin:0 0 12px;font-size:14px}\n.obs-drive{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;text-decoration:none;color:inherit;background:linear-gradient(120deg,rgba(66,133,244,.22),rgba(255,255,255,.04));border:1px solid rgba(110,160,255,.45)}\n.obs-drive .dico{font-size:26px}\n.obs-drive b{display:block;font-size:14px}\n.obs-drive small{display:block;font-size:12px;color:var(--muted,#A3ABB8)}\n.obs-drive .go{margin-left:auto;font-size:22px;color:#8EC5FF}\n.obs-n{margin:10px 0 0;font-size:12px;color:var(--muted,#A3ABB8)}\n.obs-save{margin-top:12px;padding:10px 12px;border-radius:12px;font-size:13px;background:rgba(255,181,71,.10);border:1px solid rgba(255,181,71,.35)}\n@media (prefers-reduced-motion:reduce){ .idwel,.idwel-c,.idpop{transition:none} }\n"; document.head.appendChild(st); })();
  (function(){ var st = document.createElement('style'); st.textContent = '.idout{display:block;width:100%;margin-top:10px;height:40px;border-radius:12px;border:1px solid rgba(255,107,107,.45);background:rgba(255,107,107,.10);color:#FFB3B3;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.idout:hover{background:rgba(255,107,107,.18)}.idinst{display:block;width:100%;margin-top:10px;height:42px;border-radius:12px;border:1px solid rgba(255,106,26,.55);background:linear-gradient(180deg,rgba(255,106,26,.22),rgba(255,106,26,.10));color:#FFD2B5;font:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .2s ease,transform .15s ease}.idinst:hover{background:rgba(255,106,26,.28)}.idinst:active{transform:scale(.98)}.idios{margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(255,106,26,.08);border:1px solid rgba(255,106,26,.35);display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:#E8ECF2}.idios b{color:#FFD2B5;font-size:13px}'; document.head.appendChild(st); })();
  var ME = null;          // { nom, avatar, couleur, role: 'own'|'edi'|'obs', depot, enLigne }
  var pop = null;

  var ROLES = {
    own: { label: 'Admin', ico: '👑' },
    edi: { label: 'Éditeur', ico: '✏️' },
    obs: { label: 'Élève', ico: '🎓' }
  };

  function el(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function badge(role, big){ var b = el('span', 'idb ' + role + (big ? ' lg' : '')); b.textContent = ROLES[role].ico + ' ' + ROLES[role].label; return b; }
  function avatar(big){
    var w = el('span', 'idav' + (big ? ' big' : ''));
    w.style.setProperty('--ac', ME.couleur || '#FF7A2F');
    var img = document.createElement('img'); img.alt = ''; img.src = ME.avatar; w.appendChild(img);
    return w;
  }
  function driveUrl(){
    var u = window.SITE && SITE.infos && SITE.infos.depotDrive;
    return (typeof u === 'string' && /^https:\/\//.test(u)) ? u : '';
  }
  function droits(){
    var r = ME.role;
    return [
      { ico: '👀', t: 'Voir les cours', ok: true },
      { ico: '📤', t: 'Déposer', ok: ME.depot || !!depotUrl(), alt: driveUrl() ? 'via Drive' : 'via Gaétan' },
      { ico: '💾', t: 'Progression en ligne', ok: ME.enLigne, alt: 'sur ce PC' },
      { ico: '⚙️', t: 'Gérer l\'accès', ok: r === 'own' }
    ];
  }
  function phrase(){
    if (ME.role === 'own') return 'Tu gères le site et les comptes.';
    if (ME.role === 'edi') return 'Tu peux tout faire, sauf gérer qui a accès.';
    return 'Ton compte perso : tes notes, ton calendrier et tes cartes ne sont visibles que par toi.';
  }

  /* ---------- Modèle C : écran d'accueil ---------- */
  function welcome(){
    try { if (sessionStorage.getItem('btsid-vu')) return; sessionStorage.setItem('btsid-vu', '1'); } catch(e) {}
    var s = el('div', 'idwel'); s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-labelledby', 'idwel-t');
    var c = el('div', 'idwel-c');
    c.appendChild(avatar(true));
    var h = el('h1', null, 'Bonjour ' + (ME.nom || '') + ' 👋'); h.id = 'idwel-t'; if (!ME.nom) h.textContent = 'Bonjour 👋';
    c.appendChild(h);
    c.appendChild(badge(ME.role, true));
    var g = el('div', 'idwel-g');
    droits().forEach(function(d){
      var x = el('div', d.ok ? 'y' : 'n');
      x.appendChild(el('b', null, d.ico));
      x.appendChild(el('span', null, d.t));
      x.appendChild(el('i', null, d.ok ? '✓' : (d.alt || '✕')));
      g.appendChild(x);
    });
    c.appendChild(g);
    var btn = el('button', 'btn primary', 'Entrer ›'); btn.type = 'button';
    c.appendChild(btn);
    c.appendChild(el('p', 'idwel-s', 'Connecté avec ton compte · ta progression est sauvegardée en ligne'));
    s.appendChild(c);
    document.body.appendChild(s);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ s.classList.add('on'); }); });
    setTimeout(function(){ try { btn.focus({ preventScroll: true }); } catch(e) {} }, 60);
    function close(){
      document.removeEventListener('keydown', key, true);
      s.classList.remove('on'); s.classList.add('off');
      setTimeout(function(){ s.remove(); }, 380);
    }
    function key(e){ if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); close(); } }
    btn.addEventListener('click', close);
    s.addEventListener('click', function(e){ if (e.target === s) close(); });
    document.addEventListener('keydown', key, true);
  }

  /* ---------- Modèle B : profil dans la barre latérale ---------- */
  function railItem(){
    var rail = document.getElementById('rail'); if (!rail || document.getElementById('idrail')) return;
    var b = el('button', 'idrail'); b.type = 'button'; b.id = 'idrail';
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', 'Mon profil : ' + (ME.nom || 'toi') + ', ' + ROLES[ME.role].label);
    b.appendChild(avatar(false));
    var lab = el('span', 'lab');
    lab.appendChild(el('b', null, ME.nom || 'Toi'));
    var sm = el('small', ME.role, ROLES[ME.role].ico + ' ' + ROLES[ME.role].label); lab.appendChild(sm);
    b.appendChild(lab);
    rail.appendChild(b);
    b.addEventListener('click', function(e){ e.stopPropagation(); pop ? closePop() : openPop(b); });
  }
  function openPop(anchor){
    pop = el('div', 'idpop'); pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Mon profil');
    var h = el('div', 'idpop-h'); h.appendChild(avatar(false));
    var t = el('div'); t.appendChild(el('b', null, ME.nom || 'Toi')); t.appendChild(el('span', null, 'Compte du site')); h.appendChild(t);
    pop.appendChild(h);
    var r = el('p', 'idpop-r'); r.appendChild(badge(ME.role)); r.appendChild(document.createTextNode(' ' + phrase())); pop.appendChild(r);
    var ul = el('ul', 'idlist');
    droits().forEach(function(d){
      var li = el('li', d.ok ? 'y' : 'n');
      li.appendChild(el('b', null, d.ok ? '✅' : '➖'));
      li.appendChild(el('span', null, d.t + (d.ok ? '' : (d.alt ? ' : ' + d.alt : ' : non'))));
      ul.appendChild(li);
    });
    pop.appendChild(ul);
    if (ME.role === 'own') {
      var lm = el('a', 'idlink', '🛡️ Gérer les membres et leurs droits ›'); lm.href = '#membres'; lm.addEventListener('click', function(){ closePop(); }); pop.appendChild(lm);
    }
    if (depotUrl()) {
      var dpl = el('button', 'idlink', '📤 Déposer un cours (photo ou PDF) ›'); dpl.type = 'button';
      dpl.addEventListener('click', function(){ closePop(); depotModal('', 'cours'); }); pop.appendChild(dpl);
    } else if (ME.role !== 'own' && driveUrl()) {
      var a = el('a', 'idlink', '📁 Déposer un cours (dossier Drive) ›'); a.href = driveUrl(); a.target = '_blank'; a.rel = 'noopener';
      pop.appendChild(a);
    }
    if (window.BTSINSTALL && window.BTSINSTALL.possible()) {
      var ins = el('button', 'idinst', '📱 Installer l\'appli sur cet appareil'); ins.type = 'button';
      ins.addEventListener('click', async function(e){
        e.stopPropagation();
        var r = await window.BTSINSTALL.lancer();
        var AIDES = {
          ios: ['Sur iPhone / iPad (Safari) :', '1. Touche le bouton Partager (carré avec une flèche ↑)', '2. Choisis « Sur l\'écran d\'accueil »', '3. Touche « Ajouter »'],
          android: ['Sur Android :', 'Chrome : touche ⋮ en haut à droite → « Installer l\'application » (ou « Ajouter à l\'écran d\'accueil »)', 'Samsung Internet : menu ≡ → « Ajouter la page à » → « Écran d\'accueil »', 'Si rien n\'apparaît : recharge la page, attends 5 secondes et réessaie'],
          pc: ['Sur ordinateur :', 'Chrome ou Edge : clique l\'icône d\'installation au bout de la barre d\'adresse (écran avec une flèche ↓)', 'ou menu ⋮ → « Caster, enregistrer et partager » → « Installer la page en tant qu\'application »', 'Firefox ne sait pas installer les sites : utilise Chrome ou Edge']
        };
        if (AIDES[r]) {
          var aide = el('div', 'idios');
          AIDES[r].forEach(function(l, i){ aide.appendChild(el(i ? 'span' : 'b', null, l)); });
          ins.replaceWith(aide);
          if (window.innerWidth < 900) { var rr = anchor.getBoundingClientRect(); pop.style.top = Math.max(8, rr.top - pop.offsetHeight - 12) + 'px'; }
        } else { closePop(); }
      });
      pop.appendChild(ins);
    }
    if (window.BTSCOMPTE) { var lo = el('button', 'idout', 'Se déconnecter'); lo.type = 'button'; lo.addEventListener('click', function(){ window.BTSCOMPTE.deconnexion(); }); pop.appendChild(lo); }
    document.body.appendChild(pop);
    var rc = anchor.getBoundingClientRect();
    if (window.innerWidth < 900) {
      /* téléphone : la barre est en bas, on ouvre au-dessus, centré */
      pop.style.left = Math.max(8, (window.innerWidth - pop.offsetWidth) / 2) + 'px';
      pop.style.top = Math.max(8, rc.top - pop.offsetHeight - 12) + 'px';
    } else {
      var top = Math.max(12, Math.min(rc.bottom - pop.offsetHeight, window.innerHeight - pop.offsetHeight - 12));
      pop.style.top = top + 'px';
      pop.style.left = (rc.right + 14) + 'px';
    }
    anchor.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ if (pop) pop.classList.add('on'); }); });
    setTimeout(function(){
      document.addEventListener('click', outside, true);
      document.addEventListener('keydown', esc, true);
    }, 0);
  }
  function outside(e){ if (pop && !pop.contains(e.target) && !(e.target.closest && e.target.closest('#idrail'))) closePop(); }
  function esc(e){ if (e.key === 'Escape') closePop(); }
  function closePop(){
    if (!pop) return;
    var p = pop; pop = null;
    document.removeEventListener('click', outside, true);
    document.removeEventListener('keydown', esc, true);
    var b = document.getElementById('idrail'); if (b) b.setAttribute('aria-expanded', 'false');
    p.classList.remove('on'); setTimeout(function(){ p.remove(); }, 260);
  }

  /* ---------- Observateur : la zone de dépôt est remplacée ---------- */
  function obsModal(mid, kind){
    var m = null;
    try { (window.SITE && SITE.matieres || []).forEach(function(x){ if (x.id === mid) m = x; }); } catch(e) {}
    var sc = el('div', 'mod-scrim');
    var md = el('div', 'mod'); md.setAttribute('role', 'dialog'); md.setAttribute('aria-modal', 'true'); md.setAttribute('aria-labelledby', 'obs-t');
    if (m && /^#[0-9a-f]{3,8}$/i.test(m.couleur || '')) md.style.setProperty('--c', m.couleur);
    var x = el('button', 'mod-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Fermer'); md.appendChild(x);
    md.appendChild(el('p', 'num', m ? ((m.icone || '') + ' ' + m.nom) : '📚 Annales'));
    var h = el('h2', null, kind === 'annale' ? 'Déposer une annale' : 'Envoyer ton cours'); h.id = 'obs-t'; md.appendChild(h);
    var box = el('div', 'obs-box');
    var p = el('p', 'obs-t'); p.appendChild(document.createTextNode('📤 Les cours se déposent dans le '));  p.appendChild(el('b', null, 'dossier Drive de la classe')); p.appendChild(document.createTextNode(' : Claude les transforme en fiches et quiz.'));
    box.appendChild(p);
    var u = driveUrl();
    if (u) {
      var a = el('a', 'obs-drive'); a.href = u; a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(el('span', 'dico', '📁'));
      var t = el('span'); t.appendChild(el('b', null, 'Ouvrir le dossier Drive « Cours BTS – dépôts »')); t.appendChild(el('small', null, 'Glisse tes photos ou ton PDF dedans : ils seront en ligne dans l\'heure.'));
      a.appendChild(t); a.appendChild(el('span', 'go', '›'));
      box.appendChild(a);
      box.appendChild(el('p', 'obs-n', 'Pas accès au dossier ? Demande à Gaétan.'));
    } else {
      box.appendChild(el('p', 'obs-n', 'Envoie tes photos ou ton PDF à Gaétan : il les mettra en ligne.'));
    }
    md.appendChild(box);
    sc.appendChild(md);
    document.body.appendChild(sc);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ sc.classList.add('on'); }); });
    function close(){ document.removeEventListener('keydown', k, true); sc.classList.remove('on'); sc.classList.add('off'); setTimeout(function(){ sc.remove(); }, 300); }
    function k(e){ if (e.key === 'Escape') close(); }
    x.addEventListener('click', close);
    sc.addEventListener('click', function(e){ if (e.target === sc) close(); });
    document.addEventListener('keydown', k, true);
  }


  /* ---------- 📤 Dépôt direct (modèle A, 05/12/2026) : photos / PDF → script Google → dossier Drive ---------- */
  var DEPOT_URL = 'https://script.google.com/macros/s/AKfycbxPwDJouBdggmkUcanNIInWpnpLo5uG3CboDl2aO9360o32EZHc-w_P6NUDQiVYECUW3Q/exec';   // adresse du script Google (…/exec), donnée par Gaétan
  function depotUrl(){ var u = (window.SITE && SITE.infos && SITE.infos.depotScript) || DEPOT_URL; return /^https:\/\/script\.google(usercontent)?\.com\//.test(u || '') ? u : ''; }
  var DP_GENRES = [['cours', '📖 Cours'], ['exercices', '📝 Exercices'], ['corrige', '✅ Corrigé'], ['controle', '🧪 Contrôle'], ['annale', '📚 Annale']];
  var DP_OK = { 'image/jpeg': 1, 'image/png': 1, 'image/webp': 1, 'image/heic': 1, 'image/heif': 1, 'application/pdf': 1 };
  function dpShrink(f){
    return new Promise(function(res){
      if (f.type === 'application/pdf') return res({ blob: f, mime: 'application/pdf' });
      if ((f.type === 'image/jpeg' || f.type === 'image/png') && f.size < 1.5 * 1048576) return res({ blob: f, mime: f.type });
      var url = URL.createObjectURL(f), img = new Image();
      img.onload = function(){
        var k = Math.min(1, 2400 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function(b){ URL.revokeObjectURL(url); res(b ? { blob: b, mime: 'image/jpeg' } : null); }, 'image/jpeg', 0.85);
      };
      img.onerror = function(){ URL.revokeObjectURL(url); res(null); };
      img.src = url;
    });
  }
  function dpB64(blob){ return new Promise(function(res, rej){ var r = new FileReader(); r.onload = function(){ res(String(r.result).split(',')[1] || ''); }; r.onerror = rej; r.readAsDataURL(blob); }); }
  function dpErr(code){
    return code === 'connexion' ? 'Ta connexion au site a expiré : recharge la page puis réessaie.'
      : code === 'trop' ? 'Beaucoup d\'envois d\'un coup : réessaie dans une heure.'
      : code === 'format' ? 'Format refusé : envoie des photos (JPG, PNG) ou un PDF.'
      : code === 'taille' ? 'Fichier trop lourd (20 Mo maximum) : coupe le PDF en deux.'
      : 'L\'envoi n\'a pas marché. Vérifie ta connexion et réessaie.';
  }
  function depotModal(mid, kind, files){
    var mats = (window.SITE && SITE.matieres) || [];
    var S = { m: mid || (mats[0] && mats[0].id) || '', g: kind === 'annale' ? 'annale' : 'cours', q: [], busy: false, fait: 0 };
    var sc = el('div', 'mod-scrim dp-scrim'), md = el('div', 'mod dp');
    md.setAttribute('role', 'dialog'); md.setAttribute('aria-modal', 'true'); md.setAttribute('aria-labelledby', 'dp-t');
    sc.appendChild(md); document.body.appendChild(sc);
    var inPhoto = el('input'); inPhoto.type = 'file'; inPhoto.accept = 'image/*'; inPhoto.setAttribute('capture', 'environment'); inPhoto.hidden = true;
    var inFile = el('input'); inFile.type = 'file'; inFile.multiple = true; inFile.accept = 'image/*,application/pdf,.pdf'; inFile.hidden = true;
    sc.appendChild(inPhoto); sc.appendChild(inFile);
    function matOf(id){ var r = null; mats.forEach(function(x){ if (x.id === id) r = x; }); return r; }
    function add(list){
      var refus = [];
      Array.prototype.forEach.call(list || [], function(f){
        var t = f.type || (/\.pdf$/i.test(f.name) ? 'application/pdf' : /\.jpe?g$/i.test(f.name) ? 'image/jpeg' : /\.png$/i.test(f.name) ? 'image/png' : /\.hei[cf]$/i.test(f.name) ? 'image/heic' : '');
        if (!DP_OK[t]) { refus.push(f.name + (/\.docx?$/i.test(f.name) ? ' (enregistre-le en PDF)' : ' (format non accepté)')); return; }
        if (S.q.length >= 30) { refus.push(f.name + ' (30 fichiers maximum par envoi)'); return; }
        S.q.push({ f: f, t: t, st: '', url: t.indexOf('image/') === 0 && !/hei[cf]/.test(t) ? URL.createObjectURL(f) : '' });
      });
      S.err = refus.length ? 'Pas ajouté : ' + refus.join(' · ') : '';
      draw();
    }
    function chips(list, cur, attr){ return list.map(function(c){ return '<button type="button" class="xp-chip' + (cur === c[0] ? ' on' : '') + '" data-' + attr + '="' + c[0] + '" aria-pressed="' + (cur === c[0]) + '">' + c[1] + '</button>'; }).join(''); }
    function escH(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function lib(n){ var nb = S.q.filter(function(x){ return x.t === 'application/pdf'; }).length, ph = S.q.length - nb; return n === undefined ? (ph && nb ? S.q.length + ' fichiers' : nb ? nb + ' PDF' : ph + ' photo' + (ph > 1 ? 's' : '')) : ''; }
    function draw(){
      if (S.fini) return drawOk();
      var oldRow = md.querySelector('.dp-row'); if (oldRow) S.rowX = oldRow.scrollLeft;
      var m = matOf(S.m);
      if (m && /^#[0-9a-f]{3,8}$/i.test(m.couleur || '')) md.style.setProperty('--c', m.couleur);
      var envoi = S.busy ? S.q.filter(function(x){ return x.st === 'ok'; }).length : 0;
      md.innerHTML = '<button type="button" class="mod-x" data-dpx aria-label="Fermer">×</button>' +
        '<p class="num">📤 Dépôt</p><h2 id="dp-t">' + (S.g === 'annale' ? 'Déposer une annale' : 'Déposer un cours') + '</h2>' +
        '<p class="dp-sub">Prends ta feuille en photo, Claude l\'ajoute au site.</p>' +
        '<p class="dp-l">Matière</p><div class="xp-chips dp-row">' + chips(mats.map(function(x){ return [x.id, (x.icone || '') + ' ' + escH(x.nom)]; }), S.m, 'dpm') + '</div>' +
        '<p class="dp-l">C\'est quoi ?</p><div class="xp-chips">' + chips(DP_GENRES, S.g, 'dpg') + '</div>' +
        '<p class="dp-l">Tes fichiers' + (S.q.length ? ' · ' + S.q.length : '') + '</p>' +
        (S.q.length ? '<div class="dp-grid">' + S.q.map(function(x, i){
          return '<div class="dp-th' + (x.st ? ' ' + x.st : '') + '">' + (x.url ? '<img src="' + x.url + '" alt="">' : '<span class="dp-pdf">' + (x.t === 'application/pdf' ? 'PDF' : 'Photo') + '</span>') +
            '<span class="dp-n">' + (x.t === 'application/pdf' ? escH(x.f.name.slice(0, 18)) : 'p.' + (i + 1)) + '</span>' +
            (x.st === 'ok' ? '<span class="dp-st">✓</span>' : x.st === 'run' ? '<span class="dp-st run"></span>' : x.st === 'ko' ? '<span class="dp-st ko">!</span>' : (S.busy ? '' : '<button type="button" class="dp-rm" data-dprm="' + i + '" aria-label="Retirer">✕</button>')) + '</div>';
        }).join('') + '</div>' : '<p class="dp-empty">Aucun fichier pour l\'instant. Ajoute tes photos (une par page) ou un PDF.</p>') +
        (S.busy ? '' : '<div class="dp-two"><button type="button" class="btn" data-dpphoto>📸 Photo</button><button type="button" class="btn" data-dpfile>📁 Fichier / PDF</button></div>') +
        '<label class="dp-l" for="dp-note">Chapitre ou un mot pour Claude <small>(facultatif)</small></label><input id="dp-note" class="dp-in" maxlength="200" placeholder="Ex. : chapitre 2, la page 3 est floue" value="' + escH(S.note || '') + '"' + (S.busy ? ' disabled' : '') + '>' +
        (S.busy ? '<div class="dp-bar"><i style="width:' + Math.round(envoi / S.q.length * 100) + '%"></i></div><p class="dp-prog">' + envoi + ' / ' + S.q.length + ' envoyé' + (envoi > 1 ? 's' : '') + '…</p>' : '') +
        (S.err ? '<p class="form-err" role="alert">' + escH(S.err) + '</p>' : '') +
        '<button type="button" class="btn primary dp-go" data-dpgo' + (!S.q.length || S.busy ? ' disabled' : '') + '>' + (S.busy ? 'Envoi en cours…' : S.q.length ? 'Envoyer ' + lib() : 'Envoyer') + '</button>';
      var row = md.querySelector('.dp-row'), on = row && row.querySelector('.on');
      if (row) { if (S.rowX === undefined) { if (on) row.scrollLeft = Math.max(0, on.offsetLeft - 24); } else row.scrollLeft = S.rowX; }
    }
    function drawOk(){
      var m = matOf(S.m), g = DP_GENRES.filter(function(x){ return x[0] === S.g; })[0];
      md.innerHTML = '<button type="button" class="mod-x" data-dpx aria-label="Fermer">×</button>' +
        '<div class="dp-ok"><span class="dp-big" aria-hidden="true">✅</span><h2 id="dp-t">Bien reçu !</h2><p class="dp-sub">' + S.fait + ' fichier' + (S.fait > 1 ? 's' : '') + ' · ' + (m ? (m.icone || '') + ' ' + escH(m.nom) : '') + ' · ' + (g ? g[1] : '') + '</p></div>' +
        '<p class="dp-l">Et maintenant ?</p>' +
        '<div class="dp-why">⏳ <span>Claude lit ta feuille et l\'ajoute au site <b>dans l\'heure</b>.</span></div>' +
        '<div class="dp-why">🔁 <span>Si elle est déjà sur le site, il complète seulement ce qui manque.</span></div>' +
        '<div class="dp-why">🙏 <span>Merci' + (ME && ME.nom ? ' ' + escH(ME.nom) : '') + ', toute la classe en profite !</span></div>' +
        '<div class="dp-two" style="margin-top:16px"><button type="button" class="btn primary" data-dpagain>📤 Autre dépôt</button><button type="button" class="btn" data-dpx>Fermer</button></div>';
    }
    async function send(){
      var u = depotUrl(); if (!u || S.busy || !S.q.length) return;
      var noteEl = md.querySelector('#dp-note'); S.note = noteEl ? noteEl.value.trim() : '';
      var tok = '';
      try { var sb = window.BTSCOMPTE && window.BTSCOMPTE.sb(); var r = sb ? await sb.auth.getSession() : null; tok = r && r.data && r.data.session ? r.data.session.access_token : ''; } catch(e) {}
      if (!tok) { S.err = dpErr('connexion'); draw(); return; }
      var m = matOf(S.m), g = DP_GENRES.filter(function(x){ return x[0] === S.g; })[0];
      S.busy = true; S.err = ''; draw();
      var lot = Date.now().toString(36);
      for (var i = 0; i < S.q.length; i++) {
        var x = S.q[i]; if (x.st === 'ok') continue;
        x.st = 'run'; draw();
        try {
          var sh = await dpShrink(x.f);
          if (!sh) throw { code: 'format' };
          if (sh.blob.size > 20 * 1048576) throw { code: 'taille' };
          var data = await dpB64(sh.blob);
          var rep = await fetch(u, { method: 'POST', body: JSON.stringify({ token: tok, mime: sh.mime, data: data, matiere: m ? m.nom : '', genre: g ? g[1].replace(/^\S+\s/, '') : '', note: S.note, nom: ME && ME.nom || '', page: i + 1, total: S.q.length, lot: lot }) });
          var j = await rep.json();
          if (!j || !j.ok) throw { code: j && j.err };
          x.st = 'ok';
        } catch(e) { x.st = 'ko'; S.err = dpErr(e && e.code); }
        draw();
      }
      S.busy = false;
      if (S.q.every(function(x){ return x.st === 'ok'; })) { S.fait = S.q.length; S.fini = true; }
      else S.err = (S.err || dpErr()) + ' Touche « Envoyer » pour réessayer ceux qui ont échoué.';
      draw();
    }
    function close(){
      if (S.busy && !confirm('Un envoi est en cours. Fermer quand même ?')) return;
      document.removeEventListener('keydown', k, true); sc.classList.remove('on'); sc.classList.add('off');
      S.q.forEach(function(x){ if (x.url) URL.revokeObjectURL(x.url); });
      setTimeout(function(){ sc.remove(); }, 300);
    }
    function k(e){ if (e.key === 'Escape') close(); }
    sc.addEventListener('click', function(e){
      var t = e.target, d;
      if (t === sc || t.closest('[data-dpx]')) { close(); return; }
      if (S.busy) return;
      var ne = md.querySelector('#dp-note'); if (ne) S.note = ne.value;
      if ((d = t.closest('[data-dpm]'))) { S.m = d.getAttribute('data-dpm'); draw(); return; }
      if ((d = t.closest('[data-dpg]'))) { S.g = d.getAttribute('data-dpg'); draw(); return; }
      if ((d = t.closest('[data-dprm]'))) { var q = S.q.splice(+d.getAttribute('data-dprm'), 1)[0]; if (q && q.url) URL.revokeObjectURL(q.url); draw(); return; }
      if (t.closest('[data-dpphoto]')) { inPhoto.click(); return; }
      if (t.closest('[data-dpfile]')) { inFile.click(); return; }
      if (t.closest('[data-dpgo]')) { send(); return; }
      if (t.closest('[data-dpagain]')) { S.q = []; S.fini = false; S.fait = 0; S.note = ''; S.err = ''; draw(); return; }
    });
    [inPhoto, inFile].forEach(function(inp){ inp.addEventListener('change', function(){ add(inp.files); inp.value = ''; }); });
    md.addEventListener('dragover', function(e){ e.preventDefault(); md.classList.add('drag'); });
    md.addEventListener('dragleave', function(){ md.classList.remove('drag'); });
    md.addEventListener('drop', function(e){ e.preventDefault(); md.classList.remove('drag'); if (!S.busy) add(e.dataTransfer.files); });
    document.addEventListener('keydown', k, true);
    if (files && files.length) add(files); else draw();
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ sc.classList.add('on'); }); });
  }
  if (!document.getElementById('dp-css')) {
    var dpst = el('style'); dpst.id = 'dp-css';
    dpst.textContent = '.dp-scrim{z-index:120}.mod.dp{width:min(520px,100%)}.dp.drag{outline:2px dashed rgba(255,106,26,.8);outline-offset:-8px}' +
      '.dp-sub{margin:-8px 0 6px;color:var(--muted,#8D97A7);font-size:14px}.dp-l{display:block;margin:16px 0 8px;font-size:12px;font-family:var(--font-mono,monospace);letter-spacing:.06em;text-transform:uppercase;color:var(--muted,#8D97A7)}.dp-l small{text-transform:none;letter-spacing:0}' +
      '.dp .xp-chips{display:flex;flex-wrap:wrap;gap:8px}.dp .xp-chip{font:inherit;font-size:14px;font-weight:600;color:var(--text,#E7EBF1);padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);cursor:pointer;transition:background .2s ease,border-color .2s ease}.dp .xp-chip.on{background:rgba(255,106,26,.2);border-color:rgba(255,106,26,.7);color:#FFD2B5}' +
      '.dp .dp-row{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -24px;padding:2px 24px 4px;scroll-padding:24px}.dp .dp-row::-webkit-scrollbar{display:none}.dp .dp-row .xp-chip{flex:none;white-space:nowrap}' +
      '.dp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.dp-th{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#1B222C;border:1px solid rgba(255,255,255,.12);animation:dpIn .35s cubic-bezier(.2,.8,.2,1)}' +
      '@keyframes dpIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}.dp-th img{width:100%;height:100%;object-fit:cover;display:block}.dp-pdf{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;color:#FFB98A}' +
      '.dp-n{position:absolute;left:0;right:0;bottom:0;padding:14px 6px 5px;font-size:11px;text-align:center;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.75));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.dp-rm,.dp-st{position:absolute;top:6px;right:6px;width:24px;height:24px;border-radius:50%;border:0;display:grid;place-items:center;font-size:12px;font-weight:800;color:#fff;background:rgba(0,0,0,.65);cursor:pointer}.dp-st{background:#4FD67A;color:#0b0e13;cursor:default}.dp-st.ko{background:#FF6B6B;color:#fff}' +
      '.dp-st.run{background:rgba(0,0,0,.65);border:2px solid rgba(255,255,255,.25);border-top-color:#FF6A1A;animation:dpSpin .8s linear infinite}@keyframes dpSpin{to{transform:rotate(360deg)}}.dp-th.ok{border-color:rgba(79,214,122,.6)}.dp-th.ko{border-color:rgba(255,107,107,.7)}' +
      '.dp-empty{margin:0;padding:14px;border-radius:12px;border:1px dashed rgba(255,255,255,.18);color:var(--muted,#8D97A7);font-size:13.5px;text-align:center}' +
      '.dp-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.dp-two .btn{justify-content:center;height:48px}' +
      '.dp-in{width:100%;box-sizing:border-box;height:46px;padding:0 12px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);color:var(--text,#E7EBF1);font:inherit;font-size:15px;outline:0}.dp-in:focus{border-color:rgba(255,106,26,.7)}' +
      '.dp-bar{height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:14px}.dp-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FFB547,#FF6A1A);transition:width .4s ease}.dp-prog{margin:6px 0 0;font-size:13px;color:var(--muted,#8D97A7)}' +
      '.btn.dp-go{width:100%;height:52px;justify-content:center;margin-top:16px;font-size:16px}.dp-ok{text-align:center;padding:10px 0 4px}.dp-big{font-size:60px;line-height:1;display:inline-block;animation:dpIn .5s cubic-bezier(.2,.8,.2,1)}.dp-ok h2{margin:10px 0 12px}' +
      '.dp-why{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);font-size:14px;margin-top:8px}' +
      '@media (max-width:600px){.dp-scrim{place-items:end center;padding:0}.mod.dp{border-radius:24px 24px 0 0;max-height:92vh;padding-bottom:calc(20px + env(safe-area-inset-bottom))}}';
    document.head.appendChild(dpst);
  }

  /* Appelé au début de openEnvoi : true = on montre la version Observateur à la place */
  window.BTSID = {
    bloqueDepot: function(mid, kind, files){
      if (depotUrl()) { depotModal(mid, kind, files); return true; }
      if (!ME || ME.depot) return false;
      // vrai site : on ouvre directement le dossier Drive (la modale ne sert que si l'ouverture est bloquée)
      var u = driveUrl();
      if (u) { var w = null; try { w = window.open(u, '_blank'); if (w) w.opener = null; } catch(e) {} if (w) return true; }
      obsModal(mid, kind); return true;
    }
  };

  async function init(){
    var user = null;
    try { user = window.claude && window.claude.use ? await window.claude.use('user') : null; } catch(e) { user = null; }
    if (!user) return;                 // hors de Claude : rien ne change
    var me, canW = null, canA = null;
    try { me = await user.me(); } catch(e) { return; }
    try { canA = await user.can('assets.write'); } catch(e) {}
    try { canW = await user.can('data.write'); } catch(e) {}
    var role = me.isOwner ? 'own' : (me.canEdit ? 'edi' : 'obs');
    ME = {
      nom: (me.name || '').split(' ')[0],
      avatar: me.avatarUrl, couleur: me.color,
      role: role,
      depot: canA === null ? role !== 'obs' : canA,
      enLigne: canW === null ? role !== 'obs' : canW
    };
    document.documentElement.setAttribute('data-role', role);
    railItem();
    welcome();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ================= Identification (compte du site, Supabase) =================
   Modèle C : écran d'accueil à l'ouverture + Modèle B : profil en bas de la barre latérale.
   Les droits réels sont fixés par le menu « Partager » (Propriétaire / Éditeur / Observateur) :
   ce fichier ne fait que les afficher et adapter le site (dépôt → lien Drive pour un Observateur). */
(function(){
  'use strict';
  (function(){ var st = document.createElement('style'); st.id = 'btsid-css'; st.textContent = ".idav{position:relative;width:34px;height:34px;border-radius:50%;flex:none;overflow:hidden;background:var(--ac,#FF7A2F);box-shadow:0 0 0 2px rgba(255,255,255,.2),0 0 16px -4px var(--ac,#FF7A2F)}\n.idav img{width:100%;height:100%;object-fit:cover;display:block}\n.idav.big{width:84px;height:84px;box-shadow:0 0 0 3px rgba(255,255,255,.22),0 0 40px -6px var(--ac,#FF7A2F)}\n.idb{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;border:1px solid}\n.idb.own{color:#FFD46B;background:rgba(255,196,60,.14);border-color:rgba(255,196,60,.45)}\n.idb.edi{color:#8EC5FF;background:rgba(80,160,255,.14);border-color:rgba(80,160,255,.45)}\n.idb.obs{color:#C9D1DC;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.25)}\n.idb.lg{height:32px;padding:0 16px;font-size:15px}\n/* \u00e9cran d'accueil */\n.idwel{position:fixed;inset:0;z-index:150;display:grid;place-items:center;padding:20px;background:rgba(4,6,9,.6);opacity:0;transition:opacity .35s ease}\n.idwel.on{opacity:1}\n.idwel.off{opacity:0;transition-duration:.32s}\n.idwel-c{width:min(460px,100%);padding:30px 28px 22px;border-radius:30px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;\n  background:linear-gradient(160deg,rgba(255,122,47,.24),rgba(13,17,24,.95) 55%);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 30px 70px -20px rgba(0,0,0,.9);\n  transform:translate3d(0,18px,0) scale(.94);opacity:0;transition:transform .55s cubic-bezier(.34,1.45,.5,1),opacity .35s ease}\n.idwel.on .idwel-c{transform:none;opacity:1}\n.idwel.off .idwel-c{transform:translate3d(0,-10px,0) scale(.97);opacity:0;transition:transform .3s ease,opacity .25s ease}\n.idwel-c h1{font-size:30px;margin:0}\n.idwel-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;margin:6px 0 4px}\n.idwel-g div{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:13px;font-weight:600;text-align:left}\n.idwel-g span{flex:1}\n.idwel-g i{font-style:normal;font-weight:800;font-size:12px;white-space:nowrap}\n.idwel-g .y i{color:var(--ok,#4FD67A)}\n.idwel-g .n{opacity:.7}\n.idwel-g .n i{color:var(--muted,#A3ABB8)}\n.idwel-c .btn{min-width:180px;justify-content:center}\n.idwel-s{margin:0;font-size:12px;color:var(--muted,#A3ABB8)}\n/* profil dans la barre lat\u00e9rale */\n.idrail{display:none}\n@media (max-width:899px){\n  .idrail{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:54px;min-width:54px;padding:4px 6px;border:0;border-radius:22px;background:none;color:#E1E5EB;font:inherit;cursor:pointer;flex:none;position:relative;z-index:1}\n  .idrail .idav{width:26px;height:26px}\n  .idrail .lab{display:block;max-width:58px}\n  .idrail .lab b{display:block;font-size:11px;font-weight:600;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n  .idrail .lab small{display:none}\n  .idrail[aria-expanded=true]{background:rgba(255,255,255,.12)}\n  .rail:has(#idrail) a{min-width:62px !important;padding:4px 7px !important}\n  .idpop{width:min(310px,calc(100vw - 16px));transform:translate3d(0,10px,0) scale(.96);transform-origin:center bottom}\n}\n@media (min-width:900px){\n  .idrail{display:flex;align-items:center;gap:14px;width:100%;height:56px;min-height:56px;margin-top:auto;padding:0 0 0 7px;border:0;border-top:1px solid rgba(255,255,255,.12);border-radius:0 0 24px 24px;background:none;color:inherit;font:inherit;cursor:pointer;text-align:left;flex:none;position:relative;z-index:1}\n  .idrail:hover .idav{box-shadow:0 0 0 2px rgba(255,255,255,.45),0 0 18px -2px var(--ac,#FF7A2F)}\n  .idrail .lab{display:flex;flex-direction:column;line-height:1.15;min-width:0}\n  .idrail .lab b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n  .idrail .lab small{font-size:11px;font-weight:700;white-space:nowrap}\n  .idrail .lab small.own{color:#FFD46B}.idrail .lab small.edi{color:#8EC5FF}.idrail .lab small.obs{color:#C9D1DC}\n}\n.idpop{position:fixed;z-index:120;width:310px;padding:16px;border-radius:20px;background:rgba(13,17,24,.96);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 24px 50px -20px rgba(0,0,0,.9);\n  opacity:0;transform:translate3d(-10px,0,0) scale(.96);transform-origin:left bottom;transition:opacity .22s ease,transform .4s cubic-bezier(.34,1.45,.5,1)}\n.idpop.on{opacity:1;transform:none}\n.idpop-h{display:flex;gap:12px;align-items:center;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.1)}\n.idpop-h b{display:block;font-family:var(--font-display);font-size:17px}\n.idpop-h span{font-size:12px;color:var(--muted,#A3ABB8)}\n.idpop-r{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 8px;font-size:13px;color:var(--muted,#A3ABB8)}\n.idlist{list-style:none;margin:0;padding:0;display:grid;gap:6px}\n.idlist li{display:flex;gap:8px;font-size:13px;line-height:1.35;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.04)}\n.idlist li.n{color:var(--muted,#A3ABB8)}\n.idlist b{flex:none}\n.idpop-n{margin:12px 0 0;padding:10px 12px;border-radius:12px;font-size:12.5px;line-height:1.4;color:#FFC79A;background:rgba(255,122,47,.10);border:1px solid rgba(255,122,47,.3)}\n.idlink{display:block;margin-top:12px;padding:10px 12px;border-radius:12px;font-size:13px;font-weight:700;color:#8EC5FF;background:rgba(80,160,255,.12);border:1px solid rgba(80,160,255,.35);text-decoration:none}\n/* Observateur : d\u00e9p\u00f4t */\n.obs-box{margin-top:14px;padding:14px;border-radius:16px;background:rgba(255,255,255,.05);border:1px dashed rgba(255,255,255,.25)}\n.obs-t{margin:0 0 12px;font-size:14px}\n.obs-drive{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;text-decoration:none;color:inherit;background:linear-gradient(120deg,rgba(66,133,244,.22),rgba(255,255,255,.04));border:1px solid rgba(110,160,255,.45)}\n.obs-drive .dico{font-size:26px}\n.obs-drive b{display:block;font-size:14px}\n.obs-drive small{display:block;font-size:12px;color:var(--muted,#A3ABB8)}\n.obs-drive .go{margin-left:auto;font-size:22px;color:#8EC5FF}\n.obs-n{margin:10px 0 0;font-size:12px;color:var(--muted,#A3ABB8)}\n.obs-save{margin-top:12px;padding:10px 12px;border-radius:12px;font-size:13px;background:rgba(255,181,71,.10);border:1px solid rgba(255,181,71,.35)}\n@media (prefers-reduced-motion:reduce){ .idwel,.idwel-c,.idpop{transition:none} }\n"; document.head.appendChild(st); })();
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
      { ico: '📤', t: 'Déposer', ok: ME.depot, alt: driveUrl() ? 'via Drive' : 'via Gaétan' },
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
    } else if (driveUrl()) {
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

  /* Appelé au début de openEnvoi : true = on montre la version Observateur à la place */
  window.BTSID = {
    bloqueDepot: function(mid, kind){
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

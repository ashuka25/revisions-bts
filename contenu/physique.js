/* =====================================================================
   Physique appliquée — contenu tiré des cours de Gaétan
   ---------------------------------------------------------------------
   Statut : cours « Redressement non commandé » reçu le 02/12/2026 (+ TD Ex16)

   FORMAT (rappel) :
   chapitres: [
     { id: "c1", titre: "…",
       notions: [                       // vide = chapitre 🔒 À compléter
         { id: "nom-court", titre: "…", resume: "…", source: "Cours p.2",
           explication: `…`,            // HTML, maths entre $…$ ou $$…$$
           formules: [{ tex: "P = U I", legende: "…", complement: false }],
           schemas:  [{ svg: `<svg>…</svg>` ou image: "contenu/img/x.png", legende: "…" }],
           exemple:  `…`,
           exercice: { enonce: `…`, correction: `…` },
           pieges:   ["…"],
           complements: [`…`]            // 💡 ce qui ne vient PAS du prof
         }
       ],
       aRetenir: ["…"],
       quiz: [{ question: "…", choix: ["…","…"], bonne: 0, explication: "…" }]
     }
   ]
   Les textes avec du LaTeX s'écrivent avec String.raw`…`.
   ===================================================================== */

/* Dessins (RZV, défini dans index.html) : schémas et formes d'onde redessinés proprement */
(function(V){
var D = {};
function sc(k){ return D[k] ? [{ svg: D[k] }] : []; }
if (V) {
  var c = V.C, T = V.T, B = V.B, A = V.A, Ln = V.Ln, P = V.P, cu = V.curve, h, PI = Math.PI;
  var OR = '#e67e22', BL = '#2980b9', VI = '#8e44ad';
  function S(t, s, col){ return [t, s || 10.5, 400, col || c.gris]; }
  function F(t, s, col){ return [t, s || 12.5, 700, col || c.noir]; }
  /* diode verticale, passante vers le haut (anode en bas) */
  function dio(x, y, col, lab, side){
    return '<polygon points="' + (x - 8) + ',' + (y + 7) + ' ' + (x + 8) + ',' + (y + 7) + ' ' + x + ',' + (y - 7) + '" fill="' + col + '" fill-opacity=".25" stroke="' + col + '" stroke-width="2"/>' +
      Ln(x - 8, y - 7, x + 8, y - 7, col, 2.5) + (lab ? T(side === 'l' ? x - 12 : x + 12, y + 4, lab, { s: 11, w: 700, c: col, a: side === 'l' ? 'end' : 'start' }) : '');
  }
  function dot(x, y){ return '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + c.noir + '"/>'; }
  function coil(x, y1, y2){ var d = 'M' + x + ',' + y1, n = 4, s = (y2 - y1) / n; for (var k = 0; k < n; k++) d += ' a6,' + (s / 2) + ' 0 0 1 0,' + s; return P(d, c.noir, 2); }
  function res(x, y1, y2){ return '<rect x="' + (x - 7) + '" y="' + y1 + '" width="14" height="' + (y2 - y1) + '" fill="#fff" stroke="' + c.noir + '" stroke-width="2"/>'; }
  function src(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + c.noir + '" stroke-width="2"/>' + T(x, y + 4, '~', { s: r * 1.2, w: 700 }); }
  function vgrid(x0, w, n, y1, y2){ var o = ''; for (var k = 1; k < n; k++) o += Ln(Math.round(x0 + k * w / n), y1, Math.round(x0 + k * w / n), y2, '#b8c2cf', 1, '3 3'); return o; }
  function ax(x0, y0, w, up, down, lx, ly, col){ return V.axes(x0, y0, w, up, down, lx, '') + (ly ? T(x0 - 5, y0 - up + 14, ly, { s: 11, w: 700, c: col || c.noir, a: 'end' }) : ''); }
  function strip(x0, w, y, hh, cells){ var o = '', cw = w / cells.length; cells.forEach(function(cl, k){ o += '<rect x="' + (x0 + k * cw) + '" y="' + y + '" width="' + cw + '" height="' + hh + '" fill="' + cl[1] + '" fill-opacity=".18" stroke="' + cl[1] + '" stroke-width="1"/>' + T(x0 + k * cw + cw / 2, y + hh / 2 + 4, cl[0], { s: 10.5, w: 700, c: cl[1] }); }); return o; }

  /* 1. Définitions */
  h = [src(36, 40, 18), T(36, 76, 'source ~', { s: 10, w: 600 }), T(36, 88, 'mono ou tri', { s: 9.5, c: c.gris }), A(56, 40, 116, 40, c.gris),
    '<rect x="118" y="10" width="84" height="60" rx="6" fill="#fff" stroke="' + c.noir + '" stroke-width="2"/>', Ln(118, 70, 202, 10, c.noir, 1.5), T(136, 34, '~', { s: 18, w: 700 }), Ln(176, 56, 192, 56, c.noir, 2.5),
    T(160, 86, 'redresseur', { s: 11, w: 700, c: VI }), A(204, 40, 262, 40, c.gris), B(264, 20, 66, 40, c.vert, [F('charge', 11, c.vert), S('continue', 9.5)]), T(297, 76, 'récepteur =', { s: 10, w: 600 })];
  h.push(T(170, 110, 'Une tension redressée = une partie continue + une partie qui ondule', { s: 10.5, w: 700 }));
  [[8, 'v_{red}', function(t){ return .62 + .12 * Math.sin(2 * PI * 3 * t); }, OR, 172], [126, 'V_{moy}', function(){ return .62; }, BL, 172], [244, 'v_{ond}', function(t){ return .12 * Math.sin(2 * PI * 3 * t); }, c.vert, 152]].forEach(function(p){
    h.push(V.axes(p[0], p[4], 88, p[4] === 152 ? 26 : 46, p[4] === 152 ? 14 : 0, '', p[1], { c: p[3] }), cu(p[0] + 2, p[4], 82, 40, p[2], p[3], 2.5));
  });
  h.push(T(113, 152, '=', { s: 22, w: 700 }), T(231, 152, '+', { s: 22, w: 700 }));
  D.def = V.fig(182, h, 'Le redresseur transforme l\'alternatif en continu. Ce qui sort n\'est pas parfaitement plat : c\'est une valeur moyenne <b style="color:#2980b9">V<sub>moy</sub></b> plus une petite ondulation <b style="color:#27ae60">v<sub>ond</sub></b>.');

  /* 2. Simple alternance sur R */
  h = ['<circle cx="38" cy="60" r="15" fill="none" stroke="' + c.noir + '" stroke-width="2"/><circle cx="56" cy="60" r="15" fill="none" stroke="' + c.noir + '" stroke-width="2"/>',
    Ln(8, 48, 24, 52, c.noir, 2), Ln(8, 72, 24, 68, c.noir, 2), P('M70,52 L76,52 L76,24 L128,24', c.noir, 2), '<polygon points="128,16 128,32 144,24" fill="' + OR + '" fill-opacity=".25" stroke="' + OR + '" stroke-width="2"/>', Ln(144, 16, 144, 32, OR, 2.5),
    P('M144,24 L250,24 L250,40', c.noir, 2), res(250, 40, 80), P('M250,80 L250,96 L76,96 L76,68 L70,68', c.noir, 2), T(136, 12, 'D', { s: 11, w: 700, c: OR }), T(234, 64, 'R', { s: 12, w: 700, a: 'end' }),
    A(96, 88, 96, 32, BL, { w: 1.6 }), T(104, 64, 'v_{s}', { s: 12, w: 700, c: BL, a: 'start' }), A(284, 88, 284, 32, c.vert, { w: 1.6 }), T(292, 64, 'u_{c}', { s: 12, w: 700, c: c.vert, a: 'start' }),
    A(186, 24, 206, 24, VI, { w: 2 }), T(196, 16, 'i_{c}', { s: 11, w: 700, c: VI })];
  var x0 = 40, w = 280, sv = function(t){ return Math.sin(2 * PI * 2 * t); }, pos = function(t){ var v = sv(t); return v > 0 ? v : 0; };
  h.push(vgrid(x0, w, 4, 110, 300), ax(x0, 142, w + 8, 34, 30, 't', 'v_{s}', BL), cu(x0, 142, w, 26, sv, BL, 2.5),
    ax(x0, 214, w + 8, 34, 6, 't', 'u_{c}', c.vert), cu(x0, 214, w, 26, sv, '#c5ccd6', 1.2, { d: '4 3' }), cu(x0, 214, w, 26, pos, c.vert, 3, { n: 320 }),
    ax(x0, 270, w + 8, 30, 6, 't', 'i_{c}', VI), cu(x0, 270, w, 22, pos, VI, 3, { n: 320 }),
    T(8, 318, 'D', { s: 11, w: 700, c: OR, a: 'start' }), strip(x0, w, 304, 20, [['conduit', c.vert], ['bloquée', c.rouge], ['conduit', c.vert], ['bloquée', c.rouge]]));
  D.simple = V.fig(330, h, 'La diode ne laisse passer le courant que dans un sens : <b style="color:#27ae60">u<sub>c</sub></b> suit <b style="color:#2980b9">v<sub>s</sub></b> quand elle est positive, et vaut 0 le reste du temps. On perd une alternance sur deux.');

  /* 3. Pont PD2 : montage */
  h = [Ln(130, 28, 292, 28, c.noir, 2), Ln(130, 172, 292, 172, c.noir, 2), Ln(130, 28, 130, 172, c.noir, 2), Ln(210, 28, 210, 172, c.noir, 2),
    dio(130, 62, OR, 'D1', 'l'), dio(130, 138, BL, 'D3', 'l'), dio(210, 62, BL, 'D2', 'r'), dio(210, 138, OR, 'D4', 'r'), dot(130, 100), dot(210, 100), dot(130, 28), dot(210, 28), dot(130, 172), dot(210, 172),
    Ln(130, 100, 158, 100, c.noir, 2), Ln(182, 100, 210, 100, c.noir, 2), src(170, 100, 12), T(124, 96, 'A', { s: 11, w: 700, a: 'end' }), T(216, 96, 'B', { s: 11, w: 700, a: 'start' }),
    A(204, 120, 136, 120, c.noir, { w: 1.4 }), T(170, 134, 'v_{s}', { s: 11, w: 700 }),
    Ln(292, 28, 292, 40, c.noir, 2), res(292, 40, 80), Ln(292, 80, 292, 100, c.noir, 2), coil(292, 100, 148), Ln(292, 148, 292, 172, c.noir, 2), T(306, 64, 'R', { s: 11, w: 700, a: 'start' }), T(306, 128, 'L', { s: 11, w: 700, a: 'start' }),
    A(246, 28, 268, 28, VI, { w: 2.4 }), T(257, 20, 'I', { s: 11, w: 700, c: VI }), A(326, 162, 326, 38, c.vert, { w: 1.6 }), T(330, 30, 'u_{c}', { s: 11, w: 700, c: c.vert, a: 'end' }),
    B(6, 186, 160, 30, OR, [F('v_{s} > 0 : D1 + D4', 11.5, OR)], { op: .1 }), B(174, 186, 160, 30, BL, [F('v_{s} < 0 : D2 + D3', 11.5, BL)], { op: .1 })];
  D.pd2m = V.fig(222, h, 'Le pont de Graëtz : 4 diodes. Il en conduit <b>toujours deux en même temps</b>, une en haut et une en bas : <b style="color:#e67e22">D1 + D4</b> quand v<sub>s</sub> &gt; 0, <b style="color:#2980b9">D2 + D3</b> quand v<sub>s</sub> &lt; 0. Le courant traverse la charge <b>toujours dans le même sens</b>.');

  /* 4. Pont PD2 : formes d'onde */
  var ab = function(t){ return Math.abs(sv(t)); }, sq = function(t){ var v = sv(t); return Math.abs(v) < 1e-9 ? 0 : (v > 0 ? 1 : -1); };
  h = [vgrid(x0, w, 4, 8, 290), ax(x0, 44, w + 8, 36, 32, 't', 'v_{s}', BL), cu(x0, 44, w, 28, sv, BL, 2.5),
    T(34, 99, 'diodes', { s: 9.5, w: 700, c: c.gris, a: 'end' }), strip(x0, w, 84, 22, [['D1 D4', OR], ['D2 D3', BL], ['D1 D4', OR], ['D2 D3', BL]]),
    ax(x0, 176, w + 8, 56, 4, 't', 'u_{c}', c.vert), cu(x0, 176, w, 46, ab, c.vert, 3, { n: 320 }), Ln(x0, Math.round(176 - 46 * 2 / PI), x0 + w, Math.round(176 - 46 * 2 / PI), c.rouge, 1.5, '6 4'),
    T(x0 + 4, 192, 'tirets rouges : ⟨u_{c}⟩ = 2V̂_{s} / π', { s: 10.5, w: 700, c: c.rouge, a: 'start' }),
    ax(x0, 250, w + 8, 40, 38, 't', 'i_{s}', VI), cu(x0, 250, w, 22, sq, VI, 3, { n: 800 }), cu(x0, 250, w, 22, function(t){ return 4 / PI * sv(t); }, c.vert, 1.8, { d: '5 4' }),
    T(x0 + w, 300, 'pointillés : fondamental i_{sf}, en phase avec v_{s}', { s: 10, w: 600, c: c.vert, a: 'end' })];
  D.pd2o = V.fig(308, h, '<b style="color:#27ae60">u<sub>c</sub></b> = v<sub>s</sub> « retournée » : les deux alternances sont gardées, donc 2 bosses par période (fréquence <b>2f = 100 Hz</b>). Le courant du réseau <b style="color:#8e44ad">i<sub>s</sub></b> est un créneau ±I, et son fondamental est <b>en phase</b> avec v<sub>s</sub>.');

  /* 5. Pont PD3 : montage */
  h = [Ln(120, 28, 292, 28, c.noir, 2), Ln(120, 172, 292, 172, c.noir, 2)];
  [[130, 80, 'D1', "D'1"], [180, 100, 'D2', "D'2"], [230, 120, 'D3', "D'3"]].forEach(function(l, k){
    h.push(Ln(l[0], 28, l[0], 172, c.noir, 2), dio(l[0], 52, OR, l[2], 'r'), dio(l[0], 148, BL, l[3], 'r'), dot(l[0], 28), dot(l[0], 172), dot(l[0], l[1]), Ln(40, l[1], l[0], l[1], c.noir, 2), src(28, l[1], 8), T(12, l[1] + 4, 'v' + (k + 1), { s: 10, w: 700, c: [c.rouge, c.vert, BL][k], a: 'end' }));
  });
  h.push(Ln(292, 28, 292, 40, c.noir, 2), res(292, 40, 80), Ln(292, 80, 292, 100, c.noir, 2), coil(292, 100, 148), Ln(292, 148, 292, 172, c.noir, 2), T(306, 64, 'R', { s: 11, w: 700, a: 'start' }), T(306, 128, 'L', { s: 11, w: 700, a: 'start' }),
    A(252, 28, 274, 28, VI, { w: 2.4 }), T(263, 20, 'I', { s: 11, w: 700, c: VI }), A(326, 162, 326, 38, c.vert, { w: 1.6 }), T(330, 30, 'u_{c}', { s: 11, w: 700, c: c.vert, a: 'end' }),
    B(6, 186, 160, 34, OR, [F('en haut : la plus grande', 11, OR), S('des 3 tensions conduit', 9.5)], { op: .1 }), B(174, 186, 160, 34, BL, [F('en bas : la plus petite', 11, BL), S('des 3 tensions conduit', 9.5)], { op: .1 }));
  D.pd3m = V.fig(226, h, 'Le PD3 : 6 diodes, 3 en haut, 3 en bas. À chaque instant, la diode du haut reliée à la <b style="color:#e67e22">tension la plus grande</b> conduit, et celle du bas reliée à la <b style="color:#2980b9">plus petite</b>. Donc <b>u<sub>c</sub> = v<sub>max</sub> − v<sub>min</sub></b>.');

  /* 6. Pont PD3 : formes d'onde (θ de -60° à 360°) */
  var th = function(t){ return (-60 + 420 * t) * PI / 180; }, ph = [0, 2 * PI / 3, 4 * PI / 3], cols = [c.rouge, c.vert, BL];
  var vv = function(t, k){ return Math.cos(th(t) - ph[k]); }, uc = function(t){ var a = [vv(t, 0), vv(t, 1), vv(t, 2)]; return Math.max.apply(null, a) - Math.min.apply(null, a); };
  var is1 = function(t){ var d = ((th(t) * 180 / PI) % 360 + 360) % 360; return (d < 60 || d > 300) ? 1 : (d > 120 && d < 240 ? -1 : 0); };
  var xd = function(deg){ return Math.round(x0 + (deg + 60) / 420 * w); }, gx = '';
  for (var dg = 0; dg <= 360; dg += 60) gx += Ln(xd(dg), 8, xd(dg), 300, '#b8c2cf', 1, '3 3');
  h = [gx, ax(x0, 82, w + 8, 74, 2, 'θ', 'u_{c}', c.vert), cu(x0, 82, w, 36, uc, c.vert, 3, { n: 420 }), Ln(x0, Math.round(82 - 36 * 3 * Math.sqrt(3) / PI), x0 + w, Math.round(82 - 36 * 3 * Math.sqrt(3) / PI), c.rouge, 1.3, '6 4')];
  ['u12', 'u13', 'u23', 'u21', 'u31', 'u32', 'u12'].forEach(function(s, k){ h.push(T(xd(-30 + 60 * k), 12, s.charAt(0) + '_{' + s.slice(1) + '}', { s: 9.5, w: 700, c: c.vert })); });
  h.push(ax(x0, 150, w + 8, 40, 36, 'θ', ''));
  [0, 1, 2].forEach(function(k){ h.push(cu(x0, 150, w, 30, function(t){ return vv(t, k); }, cols[k], 2)); h.push(T(xd(k * 120) , 112, 'v' + (k + 1), { s: 10, w: 700, c: cols[k] })); });
  var top = [['D3', -60, -60], ['D1', -60, 60], ['D2', 60, 180], ['D3', 180, 300], ['D1', 300, 360]], bot = [["D'2", -60, 0], ["D'3", 0, 120], ["D'1", 120, 240], ["D'2", 240, 360]];
  function seg(arr, y, col){ return arr.filter(function(s){ return s[2] > s[1]; }).map(function(s){ var a = xd(s[1]), b = xd(s[2]); return '<rect x="' + a + '" y="' + y + '" width="' + (b - a) + '" height="18" fill="' + col + '" fill-opacity=".18" stroke="' + col + '" stroke-width="1"/>' + T((a + b) / 2, y + 13, s[0], { s: 10, w: 700, c: col }); }).join(''); }
  h.push(T(8, 205, 'haut', { s: 9.5, w: 700, c: OR, a: 'start' }), seg(top, 192, OR), T(8, 225, 'bas', { s: 9.5, w: 700, c: BL, a: 'start' }), seg(bot, 212, BL),
    ax(x0, 270, w + 8, 34, 30, 'θ', 'i_{s1}', VI), cu(x0, 270, w, 20, is1, VI, 3, { n: 840 }), cu(x0, 270, w, 20, function(t){ return 2 * Math.sqrt(3) / PI * Math.cos(th(t)); }, c.vert, 1.8, { d: '5 4' }),
    T(x0 + w, 316, 'i_{s1} : +I, 0, −I, 0… · pointillés = fondamental, en phase avec v1', { s: 9.5, w: 600, c: VI, a: 'end' }));
  D.pd3o = V.fig(324, h, '<b style="color:#27ae60">u<sub>c</sub></b> suit toujours la plus grande tension composée : <b>6 petites bosses par période</b> (fréquence <b>6f = 300 Hz</b>), donc une tension presque plate. Chaque diode conduit pendant <b>1/3 de période</b> (120°).');

  /* 7. Spectres PD2 / PD3 */
  function bars(x, title, ranks, col){
    var o = T(x + 75, 16, title, { s: 11.5, w: 700, c: col }) + Ln(x, 140, x + 150, 140, c.noir, 1.3);
    [1, 3, 5, 7, 9, 11, 13].forEach(function(n, k){
      var bx = x + 10 + k * 20, on = ranks.indexOf(n) >= 0, hh = on ? Math.round(100 / n) : 0;
      if (on) o += '<rect x="' + (bx - 5) + '" y="' + (140 - hh) + '" width="10" height="' + hh + '" rx="2" fill="' + col + '"/>';
      else o += T(bx, 134, '×', { s: 11, w: 700, c: '#c5ccd6' });
      o += T(bx, 154, String(n), { s: 10, w: 700, c: on ? col : '#b8c2cf' });
    });
    return o;
  }
  h = [bars(10, 'PD2 (mono)', [1, 3, 5, 7, 9, 11, 13], VI), bars(180, 'PD3 (tri)', [1, 5, 7, 11, 13], BL), T(170, 172, 'rang n de l\'harmonique (fréquence = n × 50 Hz) · hauteur = 1/n', { s: 10, w: 600, c: c.gris })];
  D.spectre = V.fig(182, h, 'Les deux courants ne contiennent que des harmoniques de <b>rang impair</b>. Le PD3 a en plus <b>perdu le rang 3 et ses multiples</b> (9, 15…) : il reste 5, 7, 11, 13… Plus le rang est grand, plus la raie est petite (amplitude en 1/n).');

  /* 8. Puissances */
  h = [B(6, 8, 104, 58, BL, [F('P', 16, BL), S('fondamental en', 9.5), S('phase → W', 9.5)]), B(118, 8, 104, 58, c.rouge, [F('Q = 0', 16, c.rouge), S('φ = 0 → pas de', 9.5), S('réactif (var)', 9.5)]), B(230, 8, 104, 58, OR, [F('D', 16, OR), S('déformante :', 9.5), S('harmoniques (VAD)', 9.5)]),
    A(58, 66, 140, 92), A(170, 66, 170, 90), A(282, 66, 200, 92), B(6, 94, 328, 44, c.vert, [F('S² = P² + Q² + D²', 15, c.vert), S('S = √3 × U × I_{s} (VA)')]), A(170, 138, 170, 152),
    B(6, 154, 328, 40, c.noir, [F('F_{p} = P / S  < 1', 13), S('à cause de D, même si Q = 0')], { op: .06, sw: 1.2 }),
    src(30, 226, 14), A(48, 226, 142, 226, c.vert, { w: 3 }), T(95, 216, 'énergie', { s: 10, w: 700, c: c.vert }), B(146, 210, 70, 32, VI, [F('pont', 11, VI)], { op: .1 }), A(218, 226, 292, 226, c.vert, { w: 3 }), B(294, 210, 40, 32, c.vert, [F('=', 16, c.vert)], { op: .12 }),
    P('M292,248 L48,248', c.rouge, 2, { d: '6 4' }), T(170, 264, '✗ jamais dans l\'autre sens : les diodes bloquent (pas réversible)', { s: 10, w: 700, c: c.rouge })];
  D.puiss = V.fig(272, h, 'Côté réseau, le courant n\'est pas sinusoïdal. La puissance active <b style="color:#2980b9">P</b> passe par le fondamental, en phase avec la tension : <b style="color:#e74c3c">Q = 0</b>. Les harmoniques créent la puissance déformante <b style="color:#e67e22">D</b>, c\'est pour ça que F<sub>p</sub> &lt; 1.');

  /* 0. Carte du chapitre */
  h = [T(118, 16, 'PD2 (mono)', { s: 11.5, w: 700, c: VI }), T(262, 16, 'PD3 (tri)', { s: 11.5, w: 700, c: BL })];
  [['fréquence de u_{c}', '2f = 100 Hz', '6f = 300 Hz'], ['⟨u_{c}⟩', '2 V̂_{s} / π', '3 Û / π'], ['I_{s} efficace', 'I', '√(2/3) × I'], ['F_{p}', '2√2 / π ≈ 0,9', '3 / π ≈ 0,955'],
   ['τ d\'ondulation', '≈ 48 %', '≈ 4,7 %'], ['harmoniques i_{s}', '3, 5, 7, 9…', '5, 7, 11, 13…']].forEach(function(r, k){
    var y = 24 + k * 36;
    h.push(B(6, y, 92, 30, c.noir, [F(r[0], 10.5)], { op: .06, sw: 1 }), B(104, y, 112, 30, VI, [F(r[1], 11.5)], { op: .08, sw: 1.2 }), B(222, y, 112, 30, BL, [F(r[2], 11.5)], { op: .08, sw: 1.2 }));
  });
  h.push(T(170, 252, 'Le PD3 est plus lisse (4,7 % au lieu de 48 %) et pollue moins le réseau.', { s: 10.5, w: 700, c: c.vert }),
    B(6, 262, 164, 40, c.rouge, [F('Q = 0', 13, c.rouge), S('fondamental en phase')], { op: .08 }), B(176, 262, 158, 40, OR, [F('Pas réversible', 12, OR), S('les diodes : 1 seul sens')], { op: .08 }));
  D.carte = V.fig(308, h, 'Le chapitre en un coup d\'œil : les deux ponts à connaître et leurs valeurs clés. Û = valeur max de la tension <b>composée</b> (entre phases) pour le PD3, V̂<sub>s</sub> = valeur max de v<sub>s</sub> pour le PD2.');
}

COURS("physique", {
  chapitres: [
  { id: "c1", titre: "Redressement non commandé", nouveau: true,
    notions: [
      { id: "carte", titre: "🗺️ Carte du chapitre", resume: "PD2 et PD3 en un coup d'œil", source: "Cours p.1-4",
        explication: `Les deux ponts de diodes à connaître, côte à côte. Reviens ici avant un contrôle : tout ce qui tombe est dans ce tableau.`,
        schemas: sc('carte') },
      { id: "definitions", titre: "Redresseur et tension redressée", resume: "Alternatif → continu, V<sub>moy</sub> + v<sub>ond</sub>", source: "Cours p.1",
        explication: `<p>Un <b>redresseur</b> est un convertisseur statique : il fait passer l'énergie d'une source <b>alternative</b> (mono ou tri) vers un récepteur <b>continu</b>.</p>
<p>La tension qu'il donne n'est pas parfaitement plate : c'est une <b>composante continue</b> (la valeur moyenne) plus une <b>composante alternative</b> (l'ondulation).</p>`,
        formules: [{ tex: String.raw`v_{red} = V_{moy} + v_{ond}`, legende: "Tension redressée = moyenne + ondulation", variantes: [String.raw`v_{ond} = v_{red} - V_{moy}`] }],
        schemas: sc('def'),
        pieges: ["Non commandé = que des diodes : on ne peut pas régler la tension de sortie, elle dépend seulement du réseau."] },
      { id: "simple-alternance", titre: "Simple alternance sur charge R", resume: "1 diode : on perd une alternance sur deux", source: "Cours p.1",
        explication: `<p>Une seule diode D entre le transformateur et la résistance R. <b>D conduit quand v<sub>s</sub> &gt; 0</b> (et tant que le courant reste positif) : alors u<sub>c</sub> = v<sub>s</sub>. Quand v<sub>s</sub> &lt; 0, D est bloquée et u<sub>c</sub> = 0.</p>
<p><b>Inconvénient :</b> on ne garde que l'alternance positive, la conduction n'est pas continue.</p>`,
        formules: [
          { tex: String.raw`v_s(t) = \hat{V}_s \sin(\omega t)`, legende: "Tension du secondaire", variantes: [String.raw`v_s(t) = \hat{V}_s \sin(2 \pi f t)`] },
          { tex: String.raw`T = \dfrac{1}{f}`, legende: "Période (s) et fréquence (Hz)", variantes: [String.raw`f = \dfrac{1}{T}`] },
          { tex: String.raw`\omega = 2 \pi f`, legende: "Pulsation (rad/s)", variantes: [String.raw`f = \dfrac{\omega}{2 \pi}`] },
          { tex: String.raw`\langle u_c \rangle = \dfrac{\hat{V}_s}{\pi}`, legende: "Valeur moyenne en simple alternance", complement: true }
        ],
        schemas: sc('simple'),
        pieges: ["Loi des mailles quand D conduit : v<sub>s</sub> − u<sub>c</sub> = 0, donc u<sub>c</sub> = v<sub>s</sub>.", "La moyenne V̂<sub>s</sub>/π est un complément : elle n'est pas écrite dans ton cours."] },
      { id: "pd2", titre: "Pont de Graëtz (PD2) : les diodes", resume: "D1 + D4 si v<sub>s</sub> &gt; 0, D2 + D3 si v<sub>s</sub> &lt; 0", source: "Cours p.2",
        explication: `<p>4 diodes, charge R-L assez inductive pour que <b>i<sub>c</sub> = I = constante</b>.</p>
<p><b>En haut</b> (cathodes communes) : D1 conduit si v<sub>A</sub> &gt; v<sub>B</sub>, D2 si v<sub>A</sub> &lt; v<sub>B</sub>. <b>En bas</b> (anodes communes) : D4 si v<sub>A</sub> &gt; v<sub>B</sub>, D3 si v<sub>A</sub> &lt; v<sub>B</sub>.</p>
<p>Donc <b>D1 + D4</b> conduisent pendant l'alternance positive, <b>D2 + D3</b> pendant la négative. Résultat : u<sub>c</sub> = |v<sub>s</sub>|, et le courant du réseau est un créneau : i<sub>s</sub> = +I puis −I.</p>`,
        formules: [
          { tex: String.raw`\hat{V}_s = V_s \sqrt{2}`, legende: "Valeur max = valeur efficace × √2", variantes: [String.raw`V_s = \dfrac{\hat{V}_s}{\sqrt{2}}`] },
          { tex: String.raw`u_c = |v_s|`, legende: "La tension est « retournée »" },
          { tex: String.raw`i_s = i_{D1} - i_{D3}`, legende: "Loi des nœuds en A : i<sub>s</sub> = +I ou −I" }
        ],
        schemas: sc('pd2m').concat(sc('pd2o')),
        pieges: ["Il conduit toujours 2 diodes à la fois (une en haut, une en bas), jamais une seule.", "Le fondamental de i<sub>s</sub> est en phase avec v<sub>s</sub> : déphasage = 0."] },
      { id: "pd2-grandeurs", titre: "PD2 : moyenne, efficace, F<sub>p</sub>", resume: "⟨u<sub>c</sub>⟩ = 2V̂<sub>s</sub>/π, F<sub>p</sub> ≈ 0,9", source: "Cours p.2",
        explication: `<p>u<sub>c</sub> fait 2 bosses par période du réseau : <b>T' = T/2</b>, donc <b>f' = 2f = 100 Hz</b>.</p>
<p>Chaque diode conduit la moitié du temps : son courant moyen vaut I/2. Le courant du réseau vaut ±I, donc sa valeur efficace est <b>I</b>.</p>`,
        formules: [
          { tex: String.raw`f' = 2 f`, legende: "Fréquence de u<sub>c</sub> (100 Hz pour un réseau 50 Hz)", variantes: [String.raw`T' = \dfrac{T}{2}`] },
          { tex: String.raw`\langle u_c \rangle = \dfrac{2 \hat{V}_s}{\pi}`, legende: "Valeur moyenne de la tension redressée", variantes: [String.raw`\hat{V}_s = \dfrac{\pi \langle u_c \rangle}{2}`, String.raw`\langle u_c \rangle = \dfrac{2\sqrt{2}}{\pi} V_s \approx 0{,}9\,V_s`] },
          { tex: String.raw`\langle i_{D1} \rangle = \dfrac{I}{2}`, legende: "Courant moyen dans une diode" },
          { tex: String.raw`U_{c\,eff} = V_s`, legende: "Valeur efficace de u<sub>c</sub>" },
          { tex: String.raw`I_s = I`, legende: "Valeur efficace du courant du réseau" },
          { tex: String.raw`P = \langle u_c \rangle \times I`, legende: "Puissance active reçue par la charge" },
          { tex: String.raw`S = V_s \times I_s`, legende: "Puissance apparente fournie par le réseau" },
          { tex: String.raw`F_p = \dfrac{P}{S} = \dfrac{2\sqrt{2}}{\pi} \approx 0{,}9`, legende: "Facteur de puissance du PD2", variantes: [String.raw`F_p = \dfrac{\langle u_c \rangle \times I}{V_s \times I}`] }
        ],
        exemple: `V<sub>s</sub> = 230 V → V̂<sub>s</sub> = 230 × √2 = 325 V → ⟨u<sub>c</sub>⟩ = 2 × 325 / π = <b>207 V</b>.`,
        pieges: ["Ne confonds pas V̂<sub>s</sub> (valeur max) et V<sub>s</sub> (valeur efficace) : V̂<sub>s</sub> = V<sub>s</sub>√2.", "F<sub>p</sub> = P/S, pas cos φ : ici φ = 0 mais F<sub>p</sub> ≈ 0,9 à cause des harmoniques."] },
      { id: "ondulation", titre: "Taux d'ondulation", resume: "48 % en PD2, 4,7 % en PD3", source: "Cours p.2 et p.4",
        explication: `<p>L'<b>ondulation</b>, c'est la partie alternative qui reste sur u<sub>c</sub>. On la mesure par sa valeur efficace, et on la compare à la moyenne : c'est le <b>taux d'ondulation</b>. Plus il est petit, plus la tension est « plate ».</p>
<p>Pour le courant, on prend la raie de rang 2 (100 Hz) du spectre de i<sub>c</sub>.</p>`,
        formules: [
          { tex: String.raw`U_{c\,eff\,ond} = \sqrt{U_{c\,eff}^2 - \langle u_c \rangle^2}`, legende: "Valeur efficace de l'ondulation" },
          { tex: String.raw`\tau_{ond} = \dfrac{U_{c\,eff\,ond}}{\langle u_c \rangle}`, legende: "Taux d'ondulation de la tension" },
          { tex: String.raw`U_{c\,eff\,ond} = 0{,}31\,\hat{V}_s`, legende: "PD2 → τ = 0,31π/2 ≈ 48 %", variantes: [String.raw`\tau_{ond} = \dfrac{0{,}31\,\hat{V}_s}{\dfrac{2\hat{V}_s}{\pi}} \approx 0{,}48`] },
          { tex: String.raw`U_{c\,eff\,ond} = 0{,}045\,\hat{U}`, legende: "PD3 → τ ≈ 4,7 %", variantes: [String.raw`\tau_{ond} = \dfrac{0{,}045\,\hat{U}}{\dfrac{3\hat{U}}{\pi}} \approx 0{,}047`] },
          { tex: String.raw`\tau_{ond\,i} \approx \dfrac{I_{c1}}{\langle i_c \rangle}`, legende: "Ondulation du courant : I<sub>c1</sub> = valeur efficace de la raie à 2f" }
        ],
        exemple: `Spectre de i<sub>c</sub> (PD2) : raie à 0 Hz = 274 mA (c'est ⟨i<sub>c</sub>⟩), raie à 100 Hz d'amplitude 24 mA → I<sub>c1</sub> = 24/√2 = 17 mA → τ = 17/274 ≈ <b>6 %</b>.`,
        pieges: ["Sur un spectre, la raie à 0 Hz est la valeur moyenne. Les autres raies donnent souvent l'amplitude : divise par √2 pour avoir l'efficace.", "La bobine L lisse le courant (6 %) beaucoup mieux que la tension (48 %)."] },
      { id: "pd3", titre: "Pont PD3 (triphasé) : les diodes", resume: "Le plus grand conduit en haut, le plus petit en bas", source: "Cours p.3",
        explication: `<p>6 diodes alimentées par v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub>, charge R-L avec <b>i<sub>c</sub> = I = constante</b>.</p>
<p><b>En haut</b> : D1 conduit si v<sub>1</sub> est la plus grande des trois (v<sub>1</sub> &gt; v<sub>2</sub> et v<sub>1</sub> &gt; v<sub>3</sub>). <b>En bas</b> : D'1 conduit si v<sub>1</sub> est la plus petite. Pareil pour 2 et 3.</p>
<p>Donc u<sub>c</sub> = v<sub>max</sub> − v<sub>min</sub> : c'est toujours une tension composée. Ex. D1 et D'3 conduisent → u<sub>c</sub> = v<sub>1</sub> − v<sub>3</sub> = u<sub>13</sub>. Ordre : u<sub>12</sub>, u<sub>13</sub>, u<sub>23</sub>, u<sub>21</sub>, u<sub>31</sub>, u<sub>32</sub>, chacune pendant T/6.</p>`,
        formules: [
          { tex: String.raw`v_1 = \hat{V} \cos(\omega t)`, legende: "Phase 1", variantes: [String.raw`v_2 = \hat{V} \cos\left(\omega t - \dfrac{2\pi}{3}\right)`, String.raw`v_3 = \hat{V} \cos\left(\omega t - \dfrac{4\pi}{3}\right)`] },
          { tex: String.raw`u_c = v_{max} - v_{min}`, legende: "Toujours une tension composée (u<sub>12</sub>, u<sub>13</sub>…)" },
          { tex: String.raw`i_{s1} = i_{D1} - i_{D'1}`, legende: "Loi des nœuds : +I (D1), 0, −I (D'1), 0…" },
          { tex: String.raw`\hat{U} = \hat{V}\sqrt{3} = U\sqrt{2}`, legende: "Û = valeur max de la tension composée", variantes: [String.raw`U = \dfrac{\hat{U}}{\sqrt{2}}`] }
        ],
        schemas: sc('pd3m').concat(sc('pd3o')),
        pieges: ["Chaque diode conduit 1/3 de la période (120°), jamais la moitié.", "Le fondamental de i<sub>s1</sub> est en phase avec v<sub>1</sub> : déphasage = 0."] },
      { id: "pd3-grandeurs", titre: "PD3 : moyenne, efficace, F<sub>p</sub>", resume: "⟨u<sub>c</sub>⟩ = 3Û/π, I<sub>s</sub> = √(2/3) I, F<sub>p</sub> ≈ 0,955", source: "Cours p.3-4",
        explication: `<p>u<sub>c</sub> fait 6 bosses par période : <b>T' = T/6</b>, donc <b>f' = 6f = 300 Hz</b> pour u<sub>c</sub>. Les autres grandeurs restent à la fréquence du réseau.</p>
<p>Chaque diode conduit 1/3 du temps : courant moyen I/3, courant efficace I/√3.</p>`,
        formules: [
          { tex: String.raw`f' = 6 f`, legende: "Fréquence de u<sub>c</sub> (300 Hz pour 50 Hz)", variantes: [String.raw`T' = \dfrac{T}{6}`] },
          { tex: String.raw`\langle u_c \rangle = \dfrac{3 \hat{U}}{\pi}`, legende: "Valeur moyenne (Û = max de la tension composée)", variantes: [String.raw`\langle u_c \rangle = \dfrac{3\sqrt{2}}{\pi} U \approx 1{,}35\,U`, String.raw`\langle u_c \rangle \approx 2{,}34\,V`, String.raw`\hat{U} = \dfrac{\pi \langle u_c \rangle}{3}`] },
          { tex: String.raw`\langle i_{D1} \rangle = \dfrac{I}{3}`, legende: "Courant moyen dans une diode" },
          { tex: String.raw`U_{c\,eff} = 0{,}956\,\hat{U}`, legende: "Valeur efficace de u<sub>c</sub>" },
          { tex: String.raw`I_s = \sqrt{\dfrac{2}{3}} \times I`, legende: "Valeur efficace du courant en ligne", variantes: [String.raw`I = I_s \times \sqrt{\dfrac{3}{2}}`] },
          { tex: String.raw`I_D = \dfrac{I}{\sqrt{3}}`, legende: "Valeur efficace du courant dans une diode" },
          { tex: String.raw`S = \sqrt{3} \times U \times I_s`, legende: "Puissance apparente fournie par le réseau" },
          { tex: String.raw`F_p = \dfrac{P}{S} = \dfrac{3}{\pi} \approx 0{,}955`, legende: "Facteur de puissance du PD3", variantes: [String.raw`F_p = \dfrac{\langle u_c \rangle \times I}{\sqrt{3} \times U \times I_s}`] }
        ],
        exemple: `Réseau 400 V : Û = 400 × √2 = 566 V → ⟨u<sub>c</sub>⟩ = 3 × 566 / π = <b>540 V</b> (≈ 1,35 × 400).`,
        pieges: ["Dans 3Û/π, Û est le maximum de la tension <b>composée</b> (entre phases), pas de la tension simple.", "2,34 V et 1,35 U donnent le même résultat : 2,34 × 230 ≈ 1,35 × 400 ≈ 540 V."],
        complements: [`<b>D'où vient 2,34 ?</b> ⟨u<sub>c</sub>⟩ = 3Û/π avec Û = V√2 × √3 = V√6, donc 3√6/π × V ≈ 2,34 V.`] },
      { id: "harmoniques", titre: "Harmoniques et THD", resume: "Rangs impairs, sans le 3 en PD3", source: "Cours p.4 et TD",
        explication: `<p>Le courant pris au réseau n'est pas sinusoïdal : c'est une somme de sinusoïdes. La première (même fréquence que le réseau) est le <b>fondamental</b>, les autres sont les <b>harmoniques</b> (rang n → fréquence n × 50 Hz).</p>
<p><b>PD2</b> : harmoniques de rang impair (3, 5, 7…). <b>PD3</b> : rangs 5, 7, 11, 13… (pas de 3 ni de multiples de 3).</p>
<p>Le <b>THD</b> (taux d'harmoniques) compare l'ensemble des harmoniques au fondamental : plus il est grand, plus le courant est déformé.</p>`,
        formules: [
          { tex: String.raw`i_s(t) = \dfrac{2\sqrt{3}}{\pi} I \left[\cos \omega t - \dfrac{1}{5}\cos 5\omega t + \dfrac{1}{7}\cos 7\omega t - \dots\right]`, legende: "Décomposition du courant en ligne du PD3" },
          { tex: String.raw`I_1 = \dfrac{\sqrt{6}}{\pi} I \approx 0{,}78\,I`, legende: "Valeur efficace du fondamental (PD3)", variantes: [String.raw`I_1 = \dfrac{2\sqrt{3}}{\pi\sqrt{2}} I`] },
          { tex: String.raw`\tau = \dfrac{\sqrt{I_s^2 - I_1^2}}{I_1}`, legende: "Taux d'harmoniques de i<sub>s</sub>", variantes: [String.raw`\tau = \dfrac{\sqrt{\sum_{h=2}^{\infty} I_h^2}}{I_1}`] },
          { tex: String.raw`I = \sqrt{I_1^2 + I_2^2 + I_3^2 + \dots}`, legende: "Valeur efficace à partir des raies" },
          { tex: String.raw`i_s(t) = \sum \dfrac{4I}{n\pi} \sin(n\omega t)`, legende: "PD2 : rangs n impairs, amplitude 4I/(nπ)" }
        ],
        schemas: sc('spectre'),
        exemple: `PD3 avec I = 1,49 A : I<sub>s</sub> = √(2/3) × 1,49 = 1,217 A ; I<sub>1</sub> = 0,78 × 1,49 = 1,162 A ; τ = √(1,217² − 1,162²) / 1,162 ≈ <b>31 %</b>.`,
        pieges: ["Le THD se calcule avec les valeurs efficaces (ou les %) des harmoniques, <b>sans</b> le fondamental au numérateur.", "Les % d'un spectre sont « en % du fondamental » : la raie du fondamental vaut 100 %."] },
      { id: "puissances", titre: "Puissances et réversibilité", resume: "Q = 0, D ≠ 0, pas réversible", source: "Cours p.4",
        explication: `<p>Côté charge : P = ⟨u<sub>c</sub> × i<sub>c</sub>⟩ = I × ⟨u<sub>c</sub>⟩.</p>
<p>Côté réseau, les courants sont périodiques mais pas sinusoïdaux. <b>P et Q sont transportées par le fondamental</b> du courant. Ici le fondamental est en phase avec la tension (φ = 0), donc <b>les ponts non commandés ne consomment pas de puissance réactive</b>. La <b>puissance déformante</b> D est transportée par les harmoniques.</p>
<p><b>Réversibilité :</b> le pont n'est pas réversible, car les diodes ne laissent passer le courant que dans un sens.</p>`,
        formules: [
          { tex: String.raw`P = \sqrt{3}\, U\, I_{s1} \cos\varphi`, legende: "Puissance active (fondamental I<sub>s1</sub>)" },
          { tex: String.raw`\varphi = 0 \;\Rightarrow\; Q = 0`, legende: "Pas de puissance réactive" },
          { tex: String.raw`S^2 = P^2 + Q^2 + D^2`, legende: "D = puissance déformante (VAD)", variantes: [String.raw`D = \sqrt{S^2 - P^2 - Q^2}`] }
        ],
        schemas: sc('puiss'),
        pieges: ["Q = 0 ne veut pas dire F<sub>p</sub> = 1 : il reste D.", "Unité de D : VAD (voltampère déformant)."] },
      { id: "td", titre: "✏️ Exercices corrigés", resume: "Ex16 : alimentation 48 V et mesures de courant", source: "TD Ex16 et cours",
        exercices: [
          { titre: 'Ex16 Pb 1 — Alimentation 48 V / 75 A avec un pont PD3', enonce: 'Réseau 230 V / 400 V, 50 Hz. Sortie : V<sub>SN</sub> = 48 V, I<sub>SN</sub> = 75 A. Pont PD3 parfait, I constant. U<sub>cmoy</sub> = 2,34 V<sub>rés</sub>, rendement du pont = 1, rendement total η<sub>n</sub> = 0,93. Fondamental : I<sub>f1</sub> = 0,78 I.', dessin: 'pd3o',
            etapes: [
              { q: 'Montrer que I = 7,2 A.', r: 'P<sub>u</sub> = 48 × 75 = 3 600 W → P<sub>a</sub> = 3 600 / 0,93 = 3 871 W = U<sub>cmoy</sub> × I = 2,34 × 230 × I → I = 3 871 / 538 = <span class="res">7,2 A</span>' },
              { q: 'Valeur efficace I<sub>rés</sub> du courant en ligne ?', r: 'I<sub>rés</sub> = √(2/3) × I = √(2/3) × 7,2 = <span class="res">5,88 A</span>' },
              { q: 'Valeur efficace I<sub>f1</sub> du fondamental ?', r: 'I<sub>f1</sub> = 0,78 × 7,2 = <span class="res">5,61 A</span>' },
              { q: 'Puissance apparente S à l\'entrée du pont ?', r: 'S = √3 × U × I<sub>rés</sub> = √3 × 400 × 5,88 = <span class="res">4 073 VA</span>' },
              { q: 'Puissance active P ?', r: 'P = U<sub>cmoy</sub> × I = 2,34 × 230 × 7,2 = <span class="res">3 875 W</span>' },
              { q: 'Puissance réactive Q ?', r: 'Le fondamental est en phase avec la tension (φ = 0) → <span class="res">Q = 0</span>' },
              { q: 'Puissance déformante D ?', r: 'D = √(S² − P² − Q²) = √(4 073² − 3 875²) = <span class="res">1 254 VAD</span>' },
              { q: 'Facteur de puissance F<sub>p</sub> ?', r: 'F<sub>p</sub> = P / S = 3 875 / 4 073 = <span class="res">0,95</span> (≈ 3/π, normal pour un PD3)' }
            ] },
          { titre: 'Ex16 — Mesure du courant i<sub>1</sub> et de ses harmoniques', enonce: 'Sonde de courant : 100 mV/A. L\'oscilloscope donne 759 mV pour la valeur max de i<sub>1</sub>. Relation donnée : I<sub>1</sub> = 0,42 Î<sub>1</sub>. Le spectre donne la raie A (fondamental) à 272 mV.', dessin: 'spectre',
            etapes: [
              { q: 'Valeur max Î<sub>1</sub> ?', r: 'Î<sub>1</sub> = 759 mV ÷ 100 mV/A = <span class="res">7,59 A</span>' },
              { q: 'Vérifier que I<sub>1</sub> = 3,2 A.', r: 'I<sub>1</sub> = 0,42 × 7,59 = 3,18 ≈ <span class="res">3,2 A</span>' },
              { q: 'Pourquoi i<sub>1</sub> n\'est pas sinusoïdal ?', r: 'Le spectre montre plusieurs raies en plus du fondamental : <span class="res">il y a des harmoniques</span> qui déforment le courant.' },
              { q: 'Valeur efficace I<sub>A</sub> du fondamental ?', r: 'I<sub>A</sub> = 272 mV ÷ 100 mV/A = <span class="res">2,72 A</span>' },
              { q: 'Rang et fréquence des raies B, C, D, E ?', r: 'B : rang 5, 250 Hz · C : rang 7, 350 Hz · D : rang 11, 550 Hz · E : rang 13, 650 Hz → <span class="res">rangs impairs</span>' },
              { q: 'Valeurs efficaces avec B = 65 %, C = 26 %, D = 10 %, E = 12 % du fondamental ?', r: 'I<sub>B</sub> = 0,65 × 2,72 = 1,77 A · I<sub>C</sub> = 0,71 A · I<sub>D</sub> = 0,27 A · I<sub>E</sub> = <span class="res">0,33 A</span>' },
              { q: 'Calculer I<sub>1</sub> = √(I<sub>A</sub>² + I<sub>B</sub>² + I<sub>C</sub>² + I<sub>D</sub>² + I<sub>E</sub>²).', r: '√(2,72² + 1,77² + 0,71² + 0,27² + 0,33²) = <span class="res">3,34 A</span> ≈ 3,2 A (les % lus sur le spectre sont approximatifs)' },
              { q: 'THD = √(I<sub>B</sub>² + I<sub>C</sub>² + I<sub>D</sub>² + I<sub>E</sub>²) / I<sub>A</sub> ?', r: 'Avec les % : √(0,65² + 0,26² + 0,10² + 0,12²) = √0,514 = <span class="res">0,72 → THD ≈ 72 %</span>' }
            ],
            remarque: 'Sur ta feuille il est écrit THD = 0,64 % : refais le calcul, la formule donne environ 0,72, soit 72 %. Compare avec la valeur affichée par l\'oscilloscope (figure 6).' },
          { titre: 'Cours — Application numérique PD3 (U = 110 V, I = 1,49 A)', enonce: 'Pont PD3, U = 110 V, I = 1,49 A, P<sub>entrée</sub> = 221 W.', dessin: 'puiss',
            etapes: [
              { q: 'Valeur efficace I<sub>s</sub> ?', r: 'I<sub>s</sub> = √(2/3) × 1,49 = <span class="res">1,22 A</span>' },
              { q: 'Fondamental I<sub>1</sub> ?', r: 'I<sub>1</sub> = 2√3 / (π√2) × 1,49 = 0,78 × 1,49 = <span class="res">1,16 A</span>' },
              { q: 'Taux d\'harmoniques τ ?', r: 'τ = √(1,217² − 1,162²) / 1,162 ≈ <span class="res">31 %</span> (garde 3 chiffres : avec 1,21 et 1,16 on trouve 30 %)' },
              { q: '⟨u<sub>c</sub>⟩ ?', r: '⟨u<sub>c</sub>⟩ = 3 × 110√2 / π = <span class="res">149 V</span>' },
              { q: 'Puissance apparente S ?', r: 'S = √3 × 110 × 1,22 = <span class="res">232 VA</span>' },
              { q: 'Puissance de la charge et F<sub>p</sub> ?', r: 'P = 149 × 1,49 = 221 W → F<sub>p</sub> = 221 / 232 ≈ <span class="res">0,95</span> (théorie : 3/π ≈ 0,955)' }
            ] }
        ] }
    ],
    aRetenir: [
      'Redresseur = alternatif → continu. Non commandé = que des diodes, pas réversible.',
      'PD2 : D1 + D4 si v<sub>s</sub> &gt; 0, D2 + D3 si v<sub>s</sub> &lt; 0. u<sub>c</sub> = |v<sub>s</sub>|, f\' = 2f.',
      'PD2 : ⟨u<sub>c</sub>⟩ = 2V̂<sub>s</sub>/π, I<sub>s</sub> = I, F<sub>p</sub> ≈ 0,9, τ ≈ 48 %.',
      'PD3 : en haut la plus grande tension, en bas la plus petite. u<sub>c</sub> = tension composée, f\' = 6f.',
      'PD3 : ⟨u<sub>c</sub>⟩ = 3Û/π ≈ 1,35 U, I<sub>s</sub> = √(2/3) I, F<sub>p</sub> ≈ 0,955, τ ≈ 4,7 %.',
      'Fondamental en phase → Q = 0. Les harmoniques donnent D : S² = P² + Q² + D².',
      'THD = √(somme des harmoniques²) / fondamental.'
    ],
    quiz: [
      { type: 'qcm', question: 'Un redresseur transforme…', choix: ["de l'alternatif en continu", "du continu en alternatif", "du continu en continu", "de l'alternatif en alternatif"], bonne: 0, indice: 'Pense au symbole : ~ à gauche, = à droite.', explication: "Un redresseur fait passer l'énergie d'une source <b>alternative</b> vers un récepteur <b>continu</b>.", plus: "Continu → alternatif, c'est un onduleur. Continu → continu, un hacheur." },
      { type: 'qcm', question: 'En simple alternance sur charge R, quand la diode conduit-elle ?', choix: ['Quand v<sub>s</sub> > 0', 'Quand v<sub>s</sub> < 0', 'Tout le temps', 'Jamais'], bonne: 0, indice: 'La diode ne laisse passer le courant que dans un sens.', explication: 'D conduit quand <b>v<sub>s</sub> &gt; 0</b> : alors u<sub>c</sub> = v<sub>s</sub>.', plus: 'Le reste du temps u<sub>c</sub> = 0 : on perd une alternance sur deux.' },
      { type: 'qcm', question: 'Dans le pont PD2, quelles diodes conduisent quand v<sub>s</sub> > 0 ?', choix: ['D1 et D4', 'D2 et D3', 'D1 et D2', 'D3 et D4'], bonne: 0, indice: 'Une en haut (v<sub>A</sub> > v<sub>B</sub>) et une en bas.', explication: '<b>D1 et D4</b> quand v<sub>s</sub> &gt; 0, D2 et D3 quand v<sub>s</sub> &lt; 0.', plus: 'Il conduit toujours deux diodes en même temps : une du groupe du haut, une du groupe du bas.' },
      { type: 'num', question: 'Réseau à 50 Hz, pont PD2 : quelle est la fréquence de u<sub>c</sub> ?', reponse: 100, tol: 0, unite: 'Hz', indice: 'Combien de bosses par période ?', explication: 'T\' = T/2 → f\' = 2 × 50 = <b>100 Hz</b>', plus: 'Les deux alternances sont « retournées » : 2 bosses par période du réseau.' },
      { type: 'num', question: 'Pont PD2 : calcule ⟨u<sub>c</sub>⟩.', donnees: ['V̂<sub>s</sub> = 325 V'], reponse: 206.9, unite: 'V', indice: '⟨u<sub>c</sub>⟩ = 2V̂<sub>s</sub>/π', explication: '⟨u<sub>c</sub>⟩ = 2 × 325 / π = <b>207 V</b>', plus: 'C\'est environ 0,9 × V<sub>s</sub> = 0,9 × 230 V.' },
      { type: 'qcm', question: 'Pont PD2 avec i<sub>c</sub> = I constant : valeur efficace du courant du réseau I<sub>s</sub> ?', choix: ['I', 'I/2', 'I/√2', '√(2/3) I'], bonne: 0, indice: 'i<sub>s</sub> vaut +I ou −I.', explication: 'Un créneau ±I a pour valeur efficace <b>I</b>.', plus: 'Au carré, i<sub>s</sub>² vaut toujours I², donc la moyenne de i<sub>s</sub>² est I².' },
      { type: 'qcm', question: 'Facteur de puissance d\'un pont PD2 ?', choix: ['2√2/π ≈ 0,9', '3/π ≈ 0,955', '1', '0,5'], bonne: 0, indice: 'F<sub>p</sub> = ⟨u<sub>c</sub>⟩ I / (V<sub>s</sub> I).', explication: 'F<sub>p</sub> = (2V̂<sub>s</sub>/π) / V<sub>s</sub> = <b>2√2/π ≈ 0,9</b>', plus: '3/π ≈ 0,955, c\'est le PD3.' },
      { type: 'num', question: 'Réseau à 50 Hz, pont PD3 : quelle est la fréquence de u<sub>c</sub> ?', reponse: 300, tol: 0, unite: 'Hz', indice: 'Combien de bosses par période ?', explication: 'T\' = T/6 → f\' = 6 × 50 = <b>300 Hz</b>', plus: 'Les autres grandeurs (courants en ligne…) restent à 50 Hz.' },
      { type: 'num', question: 'Pont PD3 sur un réseau 400 V entre phases : calcule ⟨u<sub>c</sub>⟩.', donnees: ['U = 400 V'], reponse: 540, unite: 'V', indice: 'Û = U√2, puis ⟨u<sub>c</sub>⟩ = 3Û/π.', explication: 'Û = 400√2 = 566 V → ⟨u<sub>c</sub>⟩ = 3 × 566 / π = <b>540 V</b>', plus: 'Raccourci : ⟨u<sub>c</sub>⟩ ≈ 1,35 × U ≈ 2,34 × V.' },
      { type: 'num', question: 'Pont PD3 : calcule la valeur efficace du courant en ligne I<sub>s</sub>.', donnees: ['I = 7,2 A (constant)'], reponse: 5.88, unite: 'A', indice: 'I<sub>s</sub> = √(2/3) × I', explication: 'I<sub>s</sub> = √(2/3) × 7,2 = <b>5,88 A</b>', plus: 'Le courant en ligne vaut I pendant 2/3 du temps (2 × 120° sur 360°), d\'où le √(2/3).' },
      { type: 'qcm', question: 'Quels harmoniques trouve-t-on dans le courant en ligne d\'un PD3 ?', choix: ['5, 7, 11, 13…', '2, 4, 6, 8…', '3, 5, 7, 9…', 'Aucun'], bonne: 0, indice: 'Rangs impairs, mais pas les multiples de 3.', explication: 'Rangs <b>5, 7, 11, 13…</b> (de la forme 6k ± 1).', plus: 'Le PD2, lui, a tous les rangs impairs : 3, 5, 7, 9…' },
      { type: 'qcm', question: 'Un pont de diodes non commandé consomme-t-il de la puissance réactive ?', choix: ['Non, Q = 0 car φ = 0', 'Oui, beaucoup', 'Oui, Q = S', 'Ça dépend de la charge'], bonne: 0, indice: 'Regarde le déphasage du fondamental du courant.', explication: 'Le fondamental est <b>en phase</b> avec la tension : φ = 0 → <b>Q = 0</b>.', plus: 'Mais F<sub>p</sub> &lt; 1 quand même, à cause de la puissance déformante D (les harmoniques).' },
      { type: 'qcm', question: 'Pourquoi un pont de diodes n\'est-il pas réversible ?', choix: ['Les diodes ne laissent passer le courant que dans un sens', 'Le transformateur bloque', 'La bobine empêche', 'La charge est résistive'], bonne: 0, indice: 'Pense au composant de base.', explication: 'Les <b>diodes</b> ne conduisent que dans un sens : l\'énergie ne peut aller que du réseau vers la charge.', plus: 'Avec des thyristors (pont commandé), on peut parfois renvoyer de l\'énergie au réseau.' },
      { type: 'qcm', question: 'Quel pont donne la tension la plus « plate » ?', choix: ['Le PD3 (τ ≈ 4,7 %)', 'Le PD2 (τ ≈ 48 %)', 'La simple alternance', 'Ils sont pareils'], bonne: 0, indice: 'Plus il y a de bosses par période, plus c\'est lisse.', explication: 'Le <b>PD3</b> : 6 bosses par période, taux d\'ondulation ≈ <b>4,7 %</b>.', plus: 'Le PD2 n\'a que 2 bosses par période : τ ≈ 48 %.' },
      { type: 'num', question: 'Calcule la puissance déformante D.', donnees: ['S = 4 073 VA', 'P = 3 875 W', 'Q = 0'], reponse: 1254, unite: 'VAD', indice: 'S² = P² + Q² + D²', explication: 'D = √(4 073² − 3 875²) = <b>1 254 VAD</b>', plus: 'C\'est la part de S due aux harmoniques.' },
      { type: 'num', question: 'Calcule le THD du courant.', donnees: ['Harmoniques en % du fondamental : 65 %, 26 %, 10 %, 12 %'], reponse: 72, tol: 0.03, unite: '%', indice: 'THD = √(somme des carrés des harmoniques) / fondamental', explication: '√(0,65² + 0,26² + 0,10² + 0,12²) = √0,514 = 0,717 → <b>72 %</b>', plus: 'On ne met pas le fondamental (100 %) dans la racine.' }
    ]
  }
  ]
});
AJOUTS("physique", { dessins: D, chapitres: [] });
})(window.RZV);

/* =====================================================================
   Électrotechnique — contenu tiré des cours de Gaétan
   ---------------------------------------------------------------------
   Statut : Fiche de formules « BIG devoir » (6 photos reçues le 30/11/2026)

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

   AJOUTS (en bas du fichier) : contenu en plus, fusionné au chargement.
     formules : { tex, legende, variantes: ["…"] }  // variantes = formule « démêlée »
     notions  : exercices: [{ titre, enonce, etapes: [{ q, r }], remarque, dessin }]
     quiz     : type "qcm" (choix, bonne) · "num" (reponse, unite, tol) · "texte" (reponses)
                + donnees: ["…"], indice, explication, plus (« en savoir plus »), dessin
     chapitre : calc: "moteur" | "chute" | "cc" | "bilan" | "comp" | "num" (calculateur)
   ===================================================================== */

COURS("electrotechnique", {
  chapitres: [

  /* ------------------------------------------------------------------ */
  { id: "c1", titre: "Moteur asynchrone",
    notions: [
      { id: "fiche", titre: "🗺️ Carte du chapitre", resume: "Tout le chapitre en un schéma", source: "Fiche formules p.1-2",
        explication: `Tout le chapitre redessiné en un seul schéma : suis les flèches dans l'ordre où tu fais les calculs. Les notions suivantes détaillent chaque formule.`,
        schemas: []
      },
      { id: "vitesse-glissement", titre: "Vitesse de synchronisme et glissement", resume: "n<sub>s</sub>, g et n", source: "Fiche formules p.1",
        formules: [
          { tex: String.raw`n_s = \dfrac{60 \times f}{p}`, legende: "n<sub>s</sub> en tr/min, f en Hz, p = nombre de paires de pôles" },
          { tex: String.raw`n_s = \dfrac{120 \times f}{N_p}`, legende: "N<sub>p</sub> = nombre total de pôles" },
          { tex: String.raw`g = \dfrac{n_s - n}{n_s}`, legende: "Glissement en valeur décimale" },
          { tex: String.raw`g\,(\%) = \dfrac{n_s - n}{n_s} \times 100`, legende: "Glissement en pourcentage" },
          { tex: String.raw`n = n_s \times (1 - g)`, legende: "Vitesse du rotor (g en valeur décimale)" }
        ],
        pieges: [
          "Utilise <b>60 × f / p</b> si l'énoncé donne le nombre de <b>paires</b> de pôles, et <b>120 × f / N<sub>p</sub></b> s'il donne le nombre <b>total</b> de pôles."
        ]
      },
      { id: "puissances-rendement", titre: "Puissances électriques et rendement", resume: "P<sub>a</sub>, P<sub>u</sub> et η", source: "Fiche formules p.1",
        explication: String.raw`<p>$P_a$ : puissance électrique absorbée. $P_u$ : puissance mécanique utile à l'arbre.</p>`,
        formules: [
          { tex: String.raw`P_a = \sqrt{3} \times U \times I \times \cos\varphi`, legende: "Réseau triphasé équilibré" },
          { tex: String.raw`P_a = U \times I \times \cos\varphi`, legende: "Monophasé" },
          { tex: String.raw`\eta = \dfrac{P_u}{P_a}`, legende: "Rendement (valeur décimale)" },
          { tex: String.raw`\eta\,(\%) = \dfrac{P_u}{P_a} \times 100`, legende: "Rendement en pourcentage" },
          { tex: String.raw`P_u = \eta \times P_a \qquad P_a = \dfrac{P_u}{\eta}`, legende: "Retrouver P<sub>u</sub> ou P<sub>a</sub>" }
        ],
        pieges: [ "Pour calculer, utilise η en valeur décimale (90 % = 0,90)." ]
      },
      { id: "couple", titre: "Vitesse angulaire et couple", resume: "Ω, P<sub>méc</sub> et C", source: "Fiche formules p.2",
        formules: [
          { tex: String.raw`\Omega = \dfrac{2 \times \pi \times n}{60}`, legende: "Ω en rad/s si n est en tr/min" },
          { tex: String.raw`P_{\text{méc}} = C \times \Omega`, legende: "Puissance mécanique" },
          { tex: String.raw`C = \dfrac{P_u}{\Omega}`, legende: "Couple utile" },
          { tex: String.raw`C\,(\text{N·m}) = \dfrac{9550 \times P_u\,(\text{kW})}{n\,(\text{tr/min})}`, legende: "Formule rapide (P<sub>u</sub> en kW, n en tr/min)" }
        ]
      },
      { id: "couplage", titre: "Couplage étoile / triangle", resume: "Tension d'un enroulement et courant de ligne", source: "Fiche formules p.2",
        explication: String.raw`<p>U : tension entre phases. V : tension aux bornes d'un enroulement. I : courant de ligne. J : courant dans un enroulement.</p>`,
        formules: [
          { tex: String.raw`\text{Étoile (Y)} : \quad V = \dfrac{U}{\sqrt{3}} \qquad I = J`, legende: "Couplage étoile" },
          { tex: String.raw`\text{Triangle } (\Delta) : \quad V = U \qquad I = \sqrt{3} \times J`, legende: "Couplage triangle" }
        ]
      },
      { id: "pertes", titre: "Bilan des pertes du moteur", resume: "P<sub>Js</sub>, P<sub>Jr</sub>, P<sub>fer</sub>, P<sub>méca</sub>", source: "Fiche formules p.2",
        formules: [
          { tex: String.raw`\text{Pertes totales} = P_{Js} + P_{Jr} + P_{fer} + P_{\text{méca}}`, legende: "+ pertes supplémentaires si elles sont données" },
          { tex: String.raw`P_a = P_u + \text{pertes totales}`, legende: "Bilan global" },
          { tex: String.raw`P_{Js} = 3 \times R_{\text{phase}} \times J^2`, legende: "Pertes Joule stator (résistance et courant d'une phase statorique)" },
          { tex: String.raw`P_{tr} = P_{abs} - P_{Js} - P_{fer}`, legende: "Puissance transmise au rotor" },
          { tex: String.raw`P_{Jr} = g \times P_{tr}`, legende: "Pertes Joule rotor" },
          { tex: String.raw`P_{\text{méc développée}} = (1 - g) \times P_{tr}`, legende: "Puissance mécanique développée, avant les pertes mécaniques" }
        ],
        pieges: [ "Ne confonds pas les <b>pertes Joule rotor</b> (g × P<sub>tr</sub>) avec les <b>pertes mécaniques</b>." ]
      }
    ],
    aRetenir: [
      "n<sub>s</sub> = 60 f / p (paires de pôles) ou 120 f / N<sub>p</sub> (nombre total de pôles).",
      "g = (n<sub>s</sub> − n) / n<sub>s</sub>, et n = n<sub>s</sub> (1 − g) avec g en décimal.",
      "η = P<sub>u</sub> / P<sub>a</sub>, toujours en valeur décimale dans les calculs.",
      "C = P<sub>u</sub> / Ω avec Ω = 2πn / 60, ou C = 9550 × P<sub>u</sub>(kW) / n.",
      "Étoile : V = U/√3 et I = J. Triangle : V = U et I = √3 J.",
      "P<sub>tr</sub> = P<sub>a</sub> − P<sub>Js</sub> − P<sub>fer</sub>, P<sub>Jr</sub> = g P<sub>tr</sub>."
    ],
    quiz: [
      { question: "Un moteur 50 Hz a 2 paires de pôles. Sa vitesse de synchronisme vaut :", choix: ["1500 tr/min", "3000 tr/min", "750 tr/min", "1000 tr/min"], bonne: 0, explication: "n<sub>s</sub> = 60 × 50 / 2 = 1500 tr/min." },
      { question: "n<sub>s</sub> = 1500 tr/min et n = 1440 tr/min. Le glissement vaut :", choix: ["4 %", "6 %", "0,96 %", "40 %"], bonne: 0, explication: "g = (1500 − 1440) / 1500 = 0,04, soit 4 %." },
      { question: "En couplage triangle, la tension aux bornes d'un enroulement vaut :", choix: ["U", "U / √3", "√3 × U", "U / 3"], bonne: 0, explication: "En triangle, chaque enroulement est entre deux phases : V = U." },
      { question: "Les pertes Joule rotor valent :", choix: ["g × P<sub>tr</sub>", "(1 − g) × P<sub>tr</sub>", "3 × R × J²", "P<sub>a</sub> − P<sub>u</sub>"], bonne: 0, explication: "P<sub>Jr</sub> = g × P<sub>tr</sub>. (1 − g) × P<sub>tr</sub> est la puissance mécanique développée." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "c2", titre: "Chutes de tension",
    notions: [
      { id: "fiche", titre: "🗺️ Carte du chapitre", resume: "Tout le chapitre en un schéma", source: "Fiche formules p.3",
        explication: `Tout le chapitre redessiné en un seul schéma : suis les flèches dans l'ordre où tu fais les calculs. Les notions suivantes détaillent chaque formule.`,
        schemas: []
      },
      { id: "definition", titre: "Définition et résistance d'un câble", resume: "ΔU, ΔU (%) et R = ρL/S", source: "Fiche formules p.3",
        explication: String.raw`<p>La chute de tension est la différence entre la tension au départ de la ligne et celle reçue à l'extrémité.</p>
<p>Résistivité indicative à 20 °C : <b>cuivre</b> $\rho \approx 0{,}0175\ \Omega\cdot\text{mm}^2/\text{m}$, <b>aluminium</b> $\rho \approx 0{,}028\ \Omega\cdot\text{mm}^2/\text{m}$.</p>`,
        formules: [
          { tex: String.raw`\Delta U = U_{\text{départ}} - U_{\text{arrivée}}`, legende: "Chute de tension en volts" },
          { tex: String.raw`\Delta U\,(\%) = \dfrac{\Delta U}{U_{\text{référence}}} \times 100`, legende: "Chute de tension en pourcentage" },
          { tex: String.raw`U_{\text{arrivée}} = U_{\text{départ}} - \Delta U`, legende: "Tension reçue au bout de la ligne" },
          { tex: String.raw`R = \dfrac{\rho \times L}{S}`, legende: "R en Ω, ρ en Ω·mm²/m, L en m, S en mm² (un seul conducteur)" }
        ],
        pieges: [
          "Prends comme tension de référence celle demandée par l'énoncé ou prévue par la méthode de calcul.",
          "La résistance augmente avec la température : utilise la résistivité ou la résistance linéique donnée par le prof / l'énoncé."
        ]
      },
      { id: "approx-resistive", titre: "Approximation résistive (mono et tri)", resume: "ΔU avec ρ, L, I et cos φ", source: "Fiche formules p.3",
        explication: String.raw`<p>Le facteur 2 du monophasé représente l'aller et le retour (phase + neutre). En triphasé, L est la longueur simple entre la source et le récepteur. Pour une charge résistive, $\cos\varphi \approx 1$.</p>`,
        formules: [
          { tex: String.raw`\Delta U = \dfrac{2 \times \rho \times L \times I \times \cos\varphi}{S}`, legende: "Monophasé" },
          { tex: String.raw`\Delta U = \dfrac{\sqrt{3} \times \rho \times L \times I \times \cos\varphi}{S}`, legende: "Triphasé équilibré" }
        ]
      },
      { id: "r-et-x", titre: "Formule avec résistance et réactance", resume: "ΔU avec R' et X' linéiques", source: "Fiche formules p.3",
        explication: String.raw`<p>$R'$ et $X'$ sont la résistance et la réactance linéiques du câble (Ω/m), L en m, I en A. C'est une approximation usuelle pour une ligne courte.</p>`,
        formules: [
          { tex: String.raw`\Delta U \approx 2 \times L \times I \times (R' \cos\varphi + X' \sin\varphi)`, legende: "Monophasé" },
          { tex: String.raw`\Delta U \approx \sqrt{3} \times L \times I \times (R' \cos\varphi + X' \sin\varphi)`, legende: "Triphasé équilibré" }
        ]
      },
      { id: "verification-section", titre: "Vérification et calcul de section", resume: "ΔU (%) ≤ limite, puis S", source: "Fiche formules p.3",
        explication: String.raw`<p>Valeurs usuelles pour une installation alimentée directement par le réseau public BT : <b>3 %</b> pour l'éclairage et <b>5 %</b> pour les autres usages. La limite dépend du type d'installation et de l'origine de l'alimentation : vérifie la consigne du cours.</p>`,
        formules: [
          { tex: String.raw`\Delta U_{\text{calculée}}\,(\%) \le \text{limite autorisée}\,(\%)`, legende: "Condition à vérifier" },
          { tex: String.raw`S = \dfrac{2 \times \rho \times L \times I \times \cos\varphi}{\Delta U}`, legende: "Section en monophasé (approximation résistive)" },
          { tex: String.raw`S = \dfrac{\sqrt{3} \times \rho \times L \times I \times \cos\varphi}{\Delta U}`, legende: "Section en triphasé (approximation résistive)" }
        ],
        pieges: [ "Dans les formules de section, ΔU doit être en <b>volts</b>. Le résultat est en mm² si ρ est en Ω·mm²/m." ]
      }
    ],
    aRetenir: [
      "ΔU = U<sub>départ</sub> − U<sub>arrivée</sub> et ΔU (%) = ΔU / U<sub>réf</sub> × 100.",
      "R = ρ L / S pour un conducteur ; cuivre ρ ≈ 0,0175 et alu ρ ≈ 0,028 Ω·mm²/m.",
      "Mono : ΔU = 2ρLI cos φ / S (aller + retour). Tri : ΔU = √3 ρLI cos φ / S.",
      "Avec R' et X' : ΔU ≈ k × L × I × (R' cos φ + X' sin φ), avec k = 2 (mono) ou √3 (tri).",
      "Réseau public BT : 3 % éclairage, 5 % autres usages.",
      "Section : S = k ρ L I cos φ / ΔU avec ΔU en volts."
    ],
    quiz: [
      { question: "Dans ΔU = 2ρLI cos φ / S, le facteur 2 représente :", choix: ["L'aller et le retour (phase + neutre)", "Le nombre de phases", "√3 arrondi", "L'échauffement du câble"], bonne: 0, explication: "En monophasé, le courant fait l'aller par la phase et le retour par le neutre." },
      { question: "Limite usuelle de chute de tension pour l'éclairage (réseau public BT) :", choix: ["3 %", "5 %", "8 %", "1 %"], bonne: 0, explication: "3 % pour l'éclairage, 5 % pour les autres usages." },
      { question: "Résistivité du cuivre à 20 °C :", choix: ["0,0175 Ω·mm²/m", "0,028 Ω·mm²/m", "1,75 Ω·mm²/m", "0,175 Ω·mm²/m"], bonne: 0, explication: "0,028 Ω·mm²/m, c'est l'aluminium." },
      { question: "Pour retrouver une section avec S = √3 ρLI cos φ / ΔU, ΔU doit être en :", choix: ["volts", "pourcentage", "kilovolts", "ampères"], bonne: 0, explication: "ΔU en volts, sinon le résultat n'est pas en mm²." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "c3", titre: "Courants de court-circuit",
    notions: [
      { id: "fiche", titre: "🗺️ Carte du chapitre", resume: "Tout le chapitre en un schéma", source: "Fiche formules p.4",
        explication: `Tout le chapitre redessiné en un seul schéma : suis les flèches dans l'ordre où tu fais les calculs. Les notions suivantes détaillent chaque formule.`,
        schemas: []
      },
      { id: "ohm-impedance", titre: "Loi d'Ohm et impédance", resume: "I = U/R, I = U/Z, Z = √(R² + X²)", source: "Fiche formules p.4",
        explication: String.raw`<p>Le courant de court-circuit dépend de la tension et de l'impédance totale entre la source et le défaut. R : résistance en Ω, X : réactance en Ω, Z : impédance en Ω.</p>`,
        formules: [
          { tex: String.raw`I = \dfrac{U}{R}`, legende: "Circuit continu ou résistif" },
          { tex: String.raw`I = \dfrac{U}{Z}`, legende: "Courant alternatif, avec impédance" },
          { tex: String.raw`Z = \sqrt{R^2 + X^2}`, legende: "Impédance" }
        ]
      },
      { id: "icc", titre: "Courant de court-circuit", resume: "I<sub>cc</sub> mono et I<sub>cc3</sub> tri", source: "Fiche formules p.4",
        explication: String.raw`<p>Dans la formule triphasée, U est la tension entre phases et Z l'impédance équivalente par phase jusqu'au défaut. Pour un calcul réel, il faut tenir compte des impédances amont, du transformateur, des câbles et du type de défaut.</p>`,
        formules: [
          { tex: String.raw`I_{cc} = \dfrac{U}{Z}`, legende: "Court-circuit monophasé simplifié" },
          { tex: String.raw`I_{cc3} = \dfrac{U}{\sqrt{3} \times Z}`, legende: "Court-circuit triphasé équilibré" }
        ]
      },
      { id: "serie", titre: "Impédances en série", resume: "R<sub>tot</sub>, X<sub>tot</sub>, Z<sub>tot</sub>", source: "Fiche formules p.4",
        formules: [
          { tex: String.raw`R_{tot} = R_1 + R_2 + R_3 + \dots`, legende: "On additionne les résistances" },
          { tex: String.raw`X_{tot} = X_1 + X_2 + X_3 + \dots`, legende: "On additionne les réactances" },
          { tex: String.raw`Z_{tot} = \sqrt{R_{tot}^2 + X_{tot}^2}`, legende: "Puis on calcule l'impédance totale" }
        ]
      },
      { id: "transformateur", titre: "Transformateur triphasé", resume: "I<sub>n</sub> et I<sub>cc</sub> avec u<sub>cc</sub>", source: "Fiche formules p.4",
        explication: String.raw`<p>$S_n$ : puissance apparente nominale du transformateur en VA. $U_2$ : tension secondaire entre phases en V. $u_{cc}$ : tension de court-circuit en %. Cette estimation suppose que l'impédance amont est négligée.</p>`,
        formules: [
          { tex: String.raw`I_n = \dfrac{S_n}{\sqrt{3} \times U_2}`, legende: "Courant nominal secondaire" },
          { tex: String.raw`I_{cc} \approx \dfrac{I_n \times 100}{u_{cc}\,(\%)}`, legende: "Courant de court-circuit aux bornes du transformateur" }
        ],
        pieges: [ "Si u<sub>cc</sub> est en valeur décimale (ex. 0,04) : I<sub>cc</sub> ≈ I<sub>n</sub> / 0,04. Si elle est en pourcentage (4 %) : I<sub>cc</sub> ≈ I<sub>n</sub> × 100 / 4." ]
      },
      { id: "puissance-cc", titre: "Puissance de court-circuit", resume: "S<sub>cc</sub> et I<sub>cc</sub>", source: "Fiche formules p.4",
        formules: [
          { tex: String.raw`S_{cc} = \sqrt{3} \times U \times I_{cc}`, legende: "Triphasé" },
          { tex: String.raw`I_{cc} = \dfrac{S_{cc}}{\sqrt{3} \times U}`, legende: "Retrouver I<sub>cc</sub> à partir de S<sub>cc</sub>" }
        ]
      },
      { id: "protections", titre: "Choix des protections", resume: "I<sub>cu</sub> ≥ I<sub>cc</sub> présumé", source: "Fiche formules p.4",
        explication: String.raw`<ul>
<li><b>In</b> : courant nominal du disjoncteur ou du récepteur selon le contexte</li>
<li><b>Icc</b> : courant de court-circuit présumé au point considéré</li>
<li><b>Icu</b> : pouvoir de coupure ultime du disjoncteur</li>
<li><b>Ics</b> : pouvoir de coupure de service</li>
<li><b>Ir</b> : réglage de la protection contre les surcharges (thermique / long retard)</li>
<li><b>Isd</b> : seuil de déclenchement court retard, si le disjoncteur le possède</li>
<li><b>Ii / Im</b> : seuil de déclenchement instantané / magnétique, selon l'appareil</li>
</ul>`,
        formules: [
          { tex: String.raw`I_{cu} \ge I_{cc\ \text{présumé}}`, legende: "Condition de pouvoir de coupure" }
        ],
        pieges: [ "Le choix complet d'une protection demande aussi de vérifier la protection contre les surcharges, la section du câble, le temps de coupure et la sélectivité. Les appellations et réglages exacts dépendent du modèle de disjoncteur." ]
      }
    ],
    aRetenir: [
      "Z = √(R² + X²) ; en série on additionne les R d'un côté et les X de l'autre.",
      "Mono : I<sub>cc</sub> = U / Z. Tri : I<sub>cc3</sub> = U / (√3 × Z) avec U entre phases.",
      "Transfo : I<sub>n</sub> = S<sub>n</sub> / (√3 U<sub>2</sub>) et I<sub>cc</sub> ≈ I<sub>n</sub> × 100 / u<sub>cc</sub>(%).",
      "S<sub>cc</sub> = √3 × U × I<sub>cc</sub>.",
      "Condition de pouvoir de coupure : I<sub>cu</sub> ≥ I<sub>cc</sub> présumé."
    ],
    quiz: [
      { question: "Condition de pouvoir de coupure d'un disjoncteur :", choix: ["I<sub>cu</sub> ≥ I<sub>cc</sub> présumé", "I<sub>cu</sub> ≤ I<sub>n</sub>", "I<sub>r</sub> ≥ I<sub>cc</sub>", "I<sub>cs</sub> ≤ I<sub>n</sub>"], bonne: 0, explication: "Le disjoncteur doit pouvoir couper le plus grand courant de court-circuit possible à cet endroit." },
      { question: "Transformateur : I<sub>n</sub> = 1000 A et u<sub>cc</sub> = 5 %. I<sub>cc</sub> vaut environ :", choix: ["20 000 A", "5 000 A", "50 000 A", "200 A"], bonne: 0, explication: "I<sub>cc</sub> ≈ 1000 × 100 / 5 = 20 000 A." },
      { question: "I<sub>r</sub> correspond au réglage :", choix: ["de la protection contre les surcharges (thermique / long retard)", "instantané (magnétique)", "du pouvoir de coupure", "court retard"], bonne: 0, explication: "I<sub>r</sub> = long retard (surcharges). Le court retard, c'est I<sub>sd</sub> ; l'instantané, c'est I<sub>i</sub> / I<sub>m</sub>." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "c4", titre: "Bilan des puissances",
    notions: [
      { id: "fiche", titre: "🗺️ Carte du chapitre", resume: "Tout le chapitre en un schéma", source: "Fiche formules p.5",
        explication: `Tout le chapitre redessiné en un seul schéma : suis les flèches dans l'ordre où tu fais les calculs. Les notions suivantes détaillent chaque formule.`,
        schemas: []
      },
      { id: "mono-tri", titre: "Puissances en monophasé et en triphasé", resume: "S, P et Q", source: "Fiche formules p.5",
        explication: String.raw`<p>En triphasé : U = tension entre phases en V, I = courant de ligne en A. Résultats en VA, W et var.</p>`,
        formules: [
          { tex: String.raw`S = U \times I \qquad P = U \times I \times \cos\varphi \qquad Q = U \times I \times \sin\varphi`, legende: "Monophasé" },
          { tex: String.raw`S = \sqrt{3} \times U \times I`, legende: "Triphasé équilibré : puissance apparente (VA)" },
          { tex: String.raw`P = \sqrt{3} \times U \times I \times \cos\varphi`, legende: "Triphasé équilibré : puissance active (W)" },
          { tex: String.raw`Q = \sqrt{3} \times U \times I \times \sin\varphi`, legende: "Triphasé équilibré : puissance réactive (var)" }
        ]
      },
      { id: "triangle", titre: "Triangle des puissances", resume: "S² = P² + Q²", source: "Fiche formules p.5",
        explication: `<p>Ces relations s'appliquent au régime sinusoïdal avec les puissances active, réactive et apparente usuelles.</p>`,
        formules: [
          { tex: String.raw`S^2 = P^2 + Q^2 \qquad S = \sqrt{P^2 + Q^2}`, legende: "Pythagore sur le triangle des puissances" },
          { tex: String.raw`P = S \times \cos\varphi \qquad Q = S \times \sin\varphi`, legende: "P et Q à partir de S" },
          { tex: String.raw`\cos\varphi = \dfrac{P}{S} \qquad \tan\varphi = \dfrac{Q}{P}`, legende: "Facteur de puissance et tangente" },
          { tex: String.raw`Q = P \times \tan\varphi`, legende: "Q à partir de P" }
        ]
      },
      { id: "courant", titre: "Retrouver le courant", resume: "I à partir de P ou de S", source: "Fiche formules p.5",
        formules: [
          { tex: String.raw`I = \dfrac{P}{U \times \cos\varphi}`, legende: "Monophasé" },
          { tex: String.raw`I = \dfrac{P}{\sqrt{3} \times U \times \cos\varphi}`, legende: "Triphasé, à partir de P" },
          { tex: String.raw`I = \dfrac{S}{\sqrt{3} \times U}`, legende: "Triphasé, à partir de S" }
        ]
      },
      { id: "rendement", titre: "Rendement et puissances", resume: "η = P<sub>utile</sub> / P<sub>absorbée</sub>", source: "Fiche formules p.5",
        formules: [
          { tex: String.raw`\eta = \dfrac{P_{\text{utile}}}{P_{\text{absorbée}}}`, legende: "Rendement" },
          { tex: String.raw`P_{\text{utile}} = \eta \times P_{\text{absorbée}} \qquad P_{\text{absorbée}} = \dfrac{P_{\text{utile}}}{\eta}`, legende: "Retrouver une puissance" }
        ]
      },
      { id: "plusieurs-recepteurs", titre: "Plusieurs récepteurs : bilan", resume: "On additionne P et Q, pas S", source: "Fiche formules p.5",
        formules: [
          { tex: String.raw`P_{\text{totale}} = \sum P_i \qquad Q_{\text{totale}} = \sum Q_i`, legende: "On additionne les P et les Q" },
          { tex: String.raw`S_{\text{totale}} = \sqrt{P_{\text{totale}}^2 + Q_{\text{totale}}^2}`, legende: "Puis on calcule S" },
          { tex: String.raw`\cos\varphi_{\text{totale}} = \dfrac{P_{\text{totale}}}{S_{\text{totale}}}`, legende: "Facteur de puissance global" }
        ],
        pieges: [ "Additionne d'abord les P et les Q. <b>N'additionne pas directement les S</b>, sauf cas particulier indiqué dans l'exercice." ]
      },
      { id: "conversions", titre: "Conversion des unités", resume: "k = 1000", source: "Fiche formules p.5",
        explication: `<ul>
<li>1 kW = 1 000 W</li>
<li>1 kVA = 1 000 VA</li>
<li>1 kvar = 1 000 var</li>
<li>1 MW = 1 000 kW</li>
<li>1 A = 1 000 mA</li>
<li>1 kΩ = 1 000 Ω</li>
</ul>`
      }
    ],
    aRetenir: [
      "Mono : S = UI, P = UI cos φ, Q = UI sin φ.",
      "Tri : S = √3 UI, P = √3 UI cos φ, Q = √3 UI sin φ (U entre phases, I de ligne).",
      "S² = P² + Q², cos φ = P/S, tan φ = Q/P, Q = P tan φ.",
      "Tri : I = P / (√3 U cos φ) = S / (√3 U).",
      "Plusieurs récepteurs : on additionne les P et les Q, jamais directement les S.",
      "Convertis kW → W, kVA → VA, kvar → var avant de calculer."
    ],
    quiz: [
      { question: "Pour faire le bilan de plusieurs récepteurs, on additionne directement :", choix: ["Les P et les Q", "Les S", "Les cos φ", "Les courants"], bonne: 0, explication: "On additionne P et Q, puis S<sub>tot</sub> = √(P<sub>tot</sub>² + Q<sub>tot</sub>²)." },
      { question: "P = 8 kW et Q = 6 kvar. S vaut :", choix: ["10 kVA", "14 kVA", "2 kVA", "48 kVA"], bonne: 0, explication: "S = √(8² + 6²) = √100 = 10 kVA." },
      { question: "En triphasé équilibré, I = S / …", choix: ["(√3 × U)", "U", "(3 × U)", "(U × cos φ)"], bonne: 0, explication: "S = √3 × U × I, donc I = S / (√3 × U)." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "c5", titre: "Compensation de l'énergie réactive",
    notions: [
      { id: "fiche", titre: "🗺️ Carte du chapitre", resume: "Tout le chapitre en un schéma", source: "Fiche formules p.6",
        explication: `Tout le chapitre redessiné en un seul schéma : suis les flèches dans l'ordre où tu fais les calculs. Les notions suivantes détaillent chaque formule.`,
        schemas: []
      },
      { id: "qc", titre: "Puissance réactive à compenser", resume: "Q<sub>c</sub> = P (tan φ<sub>1</sub> − tan φ<sub>2</sub>)", source: "Fiche formules p.6",
        explication: String.raw`<p>La compensation consiste à installer des condensateurs pour diminuer la puissance réactive appelée au réseau et améliorer le facteur de puissance. $\varphi_1$ : angle avant compensation, $\varphi_2$ : angle après compensation.</p>`,
        formules: [
          { tex: String.raw`Q_c = P \times (\tan\varphi_1 - \tan\varphi_2)`, legende: "P en kW → Q<sub>c</sub> en kvar" },
          { tex: String.raw`\tan\varphi = \tan(\arccos(\cos\varphi))`, legende: "Retrouver tan φ à partir de cos φ (sur la TI : tan(cos⁻¹(…)))" }
        ]
      },
      { id: "avant-apres", titre: "Puissances avant et après compensation", resume: "Q<sub>1</sub>, Q<sub>2</sub>, S<sub>1</sub>, S<sub>2</sub>", source: "Fiche formules p.6",
        formules: [
          { tex: String.raw`Q_1 = P \times \tan\varphi_1 \qquad Q_2 = P \times \tan\varphi_2`, legende: "Réactif avant et après" },
          { tex: String.raw`Q_c = Q_1 - Q_2`, legende: "Ce que fournissent les condensateurs" },
          { tex: String.raw`S_1 = \sqrt{P^2 + Q_1^2} \qquad S_2 = \sqrt{P^2 + Q_2^2}`, legende: "Apparente avant et après" }
        ]
      },
      { id: "condensateurs", titre: "Capacité des condensateurs", resume: "Q<sub>c</sub> = U² ω C (×3 en triangle)", source: "Fiche formules p.6",
        explication: String.raw`<p>C en farads, Q<sub>c</sub> en var. Dans les formules triphasées, C est la capacité <b>d'un</b> condensateur. En triangle, chaque condensateur reçoit la tension composée U. En étoile, chaque condensateur reçoit $U/\sqrt{3}$.</p>`,
        formules: [
          { tex: String.raw`\omega = 2 \times \pi \times f`, legende: "Pulsation (rad/s)" },
          { tex: String.raw`Q_c = U^2 \times \omega \times C`, legende: "Condensateur monophasé" },
          { tex: String.raw`Q_c = 3 \times U^2 \times \omega \times C`, legende: "Triphasé, condensateurs en triangle" },
          { tex: String.raw`Q_c = U^2 \times \omega \times C`, legende: "Triphasé, condensateurs en étoile" }
        ],
        pieges: [ "Ne confonds pas triangle (×3) et étoile (pas de ×3)." ],
        complements: [ String.raw`Dans les deux formules triphasées, <b>U est la tension composée</b> (entre phases). Ta fiche dit « U est la tension aux bornes de chaque condensateur » : c'est vrai en monophasé et en triangle, mais pas en étoile. En étoile, chaque condensateur a $U/\sqrt{3}$, donc $Q_c = 3 \times (U/\sqrt{3})^2 \times \omega C = U^2 \omega C$. Conséquence : pour le même $Q_c$, il faut 3 fois plus de capacité en étoile qu'en triangle.` ]
      },
      { id: "courant-batterie", titre: "Courant d'une batterie de condensateurs", resume: "I<sub>c</sub> = Q<sub>c</sub> / (√3 U)", source: "Fiche formules p.6",
        formules: [
          { tex: String.raw`I_c = \dfrac{Q_c}{\sqrt{3} \times U}`, legende: "Batterie triphasée équilibrée" },
          { tex: String.raw`I_c = \dfrac{Q_c}{U}`, legende: "Monophasé" }
        ]
      },
      { id: "pourquoi", titre: "Pourquoi compenser ?", resume: "Avant / après compensation", source: "Fiche formules p.6",
        explication: `<ul>
<li><b>Courant appelé</b> : plus élevé avant → réduit après, à puissance active égale</li>
<li><b>Puissance réactive</b> : plus élevée avant → diminuée après</li>
<li><b>Facteur de puissance</b> : plus faible avant → amélioré après</li>
<li><b>Puissance apparente</b> : plus élevée avant → réduite après</li>
</ul>`,
        pieges: [ "La compensation <b>ne réduit pas la puissance active</b> nécessaire au fonctionnement du récepteur. Elle réduit surtout la puissance réactive fournie par le réseau." ]
      }
    ],
    aRetenir: [
      "Q<sub>c</sub> = P (tan φ<sub>1</sub> − tan φ<sub>2</sub>) = Q<sub>1</sub> − Q<sub>2</sub>.",
      "tan φ = tan(arccos(cos φ)) pour passer du cos φ à la tangente.",
      "ω = 2πf. Mono et étoile : Q<sub>c</sub> = U² ω C. Triangle : Q<sub>c</sub> = 3 U² ω C.",
      "Batterie tri : I<sub>c</sub> = Q<sub>c</sub> / (√3 U).",
      "Compenser baisse Q, S et I et améliore cos φ, mais P ne change pas."
    ],
    quiz: [
      { question: "La compensation de l'énergie réactive réduit :", choix: ["La puissance réactive fournie par le réseau", "La puissance active nécessaire au récepteur", "La fréquence du réseau", "La tension du réseau"], bonne: 0, explication: "P ne change pas : on réduit Q, donc S et I." },
      { question: "Condensateurs en triangle sur un réseau triphasé : Q<sub>c</sub> =", choix: ["3 × U² × ω × C", "U² × ω × C", "U² × C", "3 × U × ω × C"], bonne: 0, explication: "Chaque condensateur reçoit U : Q<sub>c</sub> = 3 × U² × ω × C." },
      { question: "P = 10 kW, tan φ<sub>1</sub> = 0,75 et tan φ<sub>2</sub> = 0,3. Q<sub>c</sub> vaut :", choix: ["4,5 kvar", "7,5 kvar", "3 kvar", "10,5 kvar"], bonne: 0, explication: "Q<sub>c</sub> = 10 × (0,75 − 0,3) = 4,5 kvar." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "c6", titre: "Méthode pour réussir les exercices",
    notions: [
      { id: "methode", titre: "Les 6 étapes", resume: "Lire, convertir, choisir, calculer, vérifier, conclure", source: "Fiche formules p.6",
        explication: `<ol>
<li><b>Lire</b> : repérer les données, les unités et ce qu'on te demande.</li>
<li><b>Convertir</b> : passer les kW en W, les kVA en VA, les % en valeur décimale si nécessaire.</li>
<li><b>Choisir</b> : identifier monophasé ou triphasé, étoile ou triangle, et la formule adaptée.</li>
<li><b>Calculer</b> : écrire la formule littérale avant de remplacer les valeurs.</li>
<li><b>Vérifier</b> : contrôler l'unité et voir si le résultat est cohérent.</li>
<li><b>Conclure</b> : encadrer le résultat et écrire une phrase avec l'unité.</li>
</ol>
<p><b>Conseil :</b> apprends d'abord les formules en gras dans ton cours, puis entraîne-toi à reconnaître quelle formule utiliser selon les données de l'énoncé.</p>`,
        schemas: []
      }
    ],
    aRetenir: [
      "Lire : données, unités, question.",
      "Convertir : kW → W, kVA → VA, % → décimal.",
      "Choisir : mono/tri, étoile/triangle, bonne formule.",
      "Calculer : formule littérale d'abord.",
      "Vérifier : unité et cohérence.",
      "Conclure : résultat encadré + phrase + unité."
    ]
  }

  ]
});
/* =====================================================================
   AJOUTS — contenu repris de Révizio (appli de révision faite à partir des mêmes cours)
   Fusionné au chargement, sans toucher aux chapitres ci-dessus : dessins expliqués,
   quiz détaillés (données, indice, « en savoir plus »), variantes de formules,
   TD corrigés pas à pas, calculateurs, chapitre Numération.
   ===================================================================== */
AJOUTS("electrotechnique", { dessins: {
  triangle: String.raw`<svg class="viz" viewBox="0 0 320 170" font-family="Roboto,Arial,sans-serif" font-size="12"><polygon points="40,140 250,140 250,40" fill="#27ae60" fill-opacity=".08"/>
 <line x1="40" y1="140" x2="250" y2="140" stroke="#2980b9" stroke-width="4"/><line x1="250" y1="140" x2="250" y2="40" stroke="#e74c3c" stroke-width="4"/><line x1="40" y1="140" x2="250" y2="40" stroke="#27ae60" stroke-width="4"/>
 <rect x="238" y="128" width="12" height="12" fill="none" stroke="#2c3e50"/><path d="M85,140 A45,45 0 0 0 80.6,120.6" fill="none" stroke="#2c3e50" stroke-width="1.5"/>
 <text x="92" y="134" fill="#2c3e50" font-size="15" font-weight="700">φ</text><text x="145" y="160" fill="#2980b9" text-anchor="middle" font-weight="700">P = active (W)</text><text x="256" y="85" fill="#e74c3c" font-weight="700" font-size="14">Q</text><text x="256" y="100" fill="#e74c3c" >(var)</text><text x="110" y="80" fill="#27ae60" font-weight="700" transform="rotate(-25 110 80)">S = apparente (VA)</text></svg><div class="vcap"><b style="color:#2980b9">P</b> = côté couché (la puissance qui travaille) · <b style="color:#e74c3c">Q</b> = côté debout (le réactif) · <b style="color:#27ae60">S</b> = la pente (le total).<br>Pythagore : <b>S² = P² + Q²</b> · <b>cos φ = P / S</b> · <b>tan φ = Q / P</b></div>`,
  compens: String.raw`<svg class="viz" viewBox="0 0 320 175" font-family="Roboto,Arial,sans-serif" font-size="12"><line x1="30" y1="150" x2="260" y2="150" stroke="#2980b9" stroke-width="4"/>
 <line x1="30" y1="150" x2="260" y2="35" stroke="#7b8794" stroke-width="2" stroke-dasharray="5 4"/><line x1="30" y1="150" x2="260" y2="95" stroke="#f39c12" stroke-width="3"/>
 <line x1="260" y1="150" x2="260" y2="95" stroke="#f39c12" stroke-width="5"/><line x1="260" y1="95" x2="260" y2="35" stroke="#27ae60" stroke-width="5"/>
 <text x="145" y="168" fill="#2980b9" text-anchor="middle" font-weight="700">P (ne change pas)</text><text x="266" y="128" fill="#f39c12" font-weight="700">Q</text><text x="266" y="141" fill="#f39c12" font-size="10">np</text><text x="266" y="68" fill="#27ae60" font-weight="700">Q</text><text x="266" y="81" fill="#27ae60" font-size="10">c</text>
 <text x="90" y="72" fill="#7b8794" transform="rotate(-27 90 72)">S avant</text><text x="120" y="118" fill="#f39c12" font-weight="700" transform="rotate(-13 120 118)">S après</text></svg><div class="vcap">Avant : on prend tout le réactif Q<sub>tot</sub> au réseau (pente grise). Les condensateurs fournissent <b style="color:#27ae60">Q<sub>c</sub></b> sur place. Il ne reste que <b style="color:#f39c12">Q<sub>np</sub></b> à prendre au réseau. <b>P ne bouge pas</b>, mais S (la pente) raccourcit, donc <b>le courant baisse</b>.</div>`,
  budget: String.raw`<svg class="viz" viewBox="0 0 320 150" font-family="Roboto,Arial,sans-serif" font-size="12"><line x1="25" y1="35" x2="295" y2="35" stroke="#2c3e50" stroke-width="3"/>
 <circle cx="25" cy="35" r="6" fill="#2980b9"/><circle cx="125" cy="35" r="6" fill="#2980b9"/><circle cx="295" cy="35" r="6" fill="#f39c12"/>
 <text x="25" y="58" fill="#2c3e50" text-anchor="start">A : origine</text><text x="125" y="58" fill="#2c3e50" text-anchor="middle">B : tableau</text><text x="295" y="58" fill="#2c3e50" text-anchor="end">C : récepteur</text>
 <text x="75" y="24" fill="#2980b9" text-anchor="middle" font-weight="700">ΔU<tspan dy="3" font-size="9">AB</tspan><tspan dy="-3"></tspan></text><text x="210" y="24" fill="#f39c12" text-anchor="middle" font-weight="700">ΔU<tspan dy="3" font-size="9">BC</tspan><tspan dy="-3"></tspan></text>
 <rect x="25" y="80" width="270" height="28" rx="6" fill="#f6f8fa" stroke="#2c3e50" stroke-width="1.5"/>
 <rect x="25" y="80" width="81" height="28" rx="6" fill="#2980b9"/><rect x="106" y="80" width="189" height="28" fill="#f39c12" fill-opacity=".85"/>
 <text x="65" y="99" fill="#fff" text-anchor="middle" font-weight="700">1,5 %</text><text x="200" y="99" fill="#fff" text-anchor="middle" font-weight="700">reste pour BC : 3,5 %</text>
 <text x="160" y="132" fill="#2c3e50" text-anchor="middle" font-weight="700">Budget total de la norme = 5 % (de A jusqu'à C)</text></svg><div class="vcap">Vois la norme comme un <b>budget</b> pour toute la ligne. AB en dépense déjà 1,5 %, il ne reste que 3,5 % pour BC. Si AB + BC dépasse le budget → <b style="color:#e74c3c">hors norme</b>.</div>`,
  longueur: String.raw`<svg class="viz" viewBox="0 0 320 110" font-family="Roboto,Arial,sans-serif" font-size="12"><text x="10" y="32" fill="#2c3e50" >100 m</text><rect x="60" y="16" width="160" height="24" rx="5" fill="#2980b9"/><text x="228" y="33" fill="#2980b9" font-weight="700">3,3 %</text>
 <text x="10" y="82" fill="#2c3e50" >130 m</text><rect x="60" y="66" width="208" height="24" rx="5" fill="#f39c12"/><text x="274" y="83" fill="#f39c12" font-weight="700">4,29 %</text></svg><div class="vcap">Câble <b>1,3 fois plus long</b> → résistance 1,3 fois plus grande → chute <b>1,3 fois plus grande</b>. C'est une règle de trois.</div>`,
  cable: String.raw`<svg class="viz" viewBox="0 0 320 150" font-family="Roboto,Arial,sans-serif" font-size="12"><rect x="10" y="50" width="70" height="56" rx="8" fill="#eaf2fb" stroke="#2980b9" stroke-width="2"/><text x="45" y="74" fill="#2980b9" text-anchor="middle" font-weight="700">Départ</text><text x="45" y="92" fill="#2980b9" text-anchor="middle" font-weight="700">400 V</text>
 <line x1="80" y1="78" x2="118" y2="78" stroke="#2c3e50" stroke-width="2"/><path d="M118,78 l6,-8 l8,16 l8,-16 l8,16 l8,-16 l8,16 l6,-8" fill="none" stroke="#2c3e50" stroke-width="2"/><line x1="170" y1="78" x2="235" y2="78" stroke="#2c3e50" stroke-width="2"/>
 <rect x="235" y="50" width="75" height="56" rx="8" fill="#fff6e5" stroke="#f39c12" stroke-width="2"/><text x="272" y="74" fill="#f39c12" text-anchor="middle" font-weight="700">Récepteur</text><text x="272" y="92" fill="#f39c12" text-anchor="middle" font-weight="700">400 − ΔU</text>
 <text x="144" y="52" fill="#2c3e50" text-anchor="middle" font-weight="700">câble = R</text><text x="144" y="30" fill="#e74c3c" text-anchor="middle" font-weight="700">ΔU = R × I perdue</text>
 <path d="M100,120 h90" stroke="#e74c3c" stroke-width="2" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e74c3c"/></marker></defs><text x="145" y="140" fill="#e74c3c" text-anchor="middle">courant I</text></svg><div class="vcap">Le câble agit comme une <b>petite résistance</b>. Le courant y « perd » un peu de tension (loi d'Ohm : ΔU = R × I). Le récepteur reçoit donc un peu moins que 400 V. Plus R ou I est grand, plus la chute est grande.</div>`,
  section: String.raw`<svg class="viz" viewBox="0 0 320 130" font-family="Roboto,Arial,sans-serif" font-size="12"><circle cx="80" cy="50" r="13" fill="#d98b3a" stroke="#2c3e50" stroke-width="2"/><circle cx="235" cy="50" r="30" fill="#d98b3a" stroke="#2c3e50" stroke-width="2"/>
 <text x="80" y="95" fill="#2c3e50" text-anchor="middle" font-weight="700">Petite section</text><text x="80" y="113" fill="#e74c3c" text-anchor="middle">R grande → ΔU grande</text>
 <text x="235" y="100" fill="#2c3e50" text-anchor="middle" font-weight="700">Grosse section</text><text x="235" y="118" fill="#27ae60" text-anchor="middle">R petite → ΔU petite</text></svg><div class="vcap">Plus le câble est <b>gros</b>, plus le courant a de place : moins de résistance, donc moins de chute. Plus il est <b>long</b>, plus la résistance augmente. C'est tout <b>R = ρ × L / S</b>.</div>`,
  allerretour: String.raw`<svg class="viz" viewBox="0 0 320 130" font-family="Roboto,Arial,sans-serif" font-size="12"><circle cx="40" cy="65" r="22" fill="#eaf2fb" stroke="#2980b9" stroke-width="2"/><text x="40" y="70" fill="#2980b9" text-anchor="middle" font-size="20">~</text>
 <circle cx="280" cy="65" r="18" fill="#fff" stroke="#f39c12" stroke-width="2"/><path d="M267,52 l26,26 M293,52 l-26,26" stroke="#f39c12" stroke-width="2"/>
 <path d="M40,43 V25 H280 V47" fill="none" stroke="#e74c3c" stroke-width="3"/><path d="M280,83 V105 H40 V87" fill="none" stroke="#2980b9" stroke-width="3"/>
 <text x="160" y="18" fill="#e74c3c" text-anchor="middle" font-weight="700">aller (phase) : L</text><text x="160" y="122" fill="#2980b9" text-anchor="middle" font-weight="700">← retour (neutre) : L</text></svg><div class="vcap">Le courant fait l'<b>aller</b> puis le <b>retour</b> : il traverse <b>2 × L</b> de câble. D'où le 2 en monophasé. En triphasé équilibré, il n'y a pas de retour par le neutre : on met √3.</div>`,
  pertes: String.raw`<svg class="viz" viewBox="0 0 320 200" font-family="Roboto,Arial,sans-serif" font-size="12"><rect x="10" y="8" width="290" height="24" rx="5" fill="#2980b9"/><text x="18" y="25" fill="#fff" font-weight="700">P absorbée (le réseau donne)</text>
 <rect x="10" y="56" width="258" height="24" rx="5" fill="#2980b9" fill-opacity=".85"/><rect x="268" y="56" width="32" height="24" rx="5" fill="#e74c3c"/><text x="18" y="73" fill="#fff" font-weight="700">P transmise au rotor</text><text x="300" y="96" fill="#e74c3c" text-anchor="end">− P<tspan dy="3" font-size="9">js</tspan><tspan dy="-3"></tspan> − P<tspan dy="3" font-size="9">fer</tspan><tspan dy="-3"></tspan> (stator)</text>
 <rect x="10" y="108" width="242" height="24" rx="5" fill="#2980b9" fill-opacity=".7"/><rect x="252" y="108" width="16" height="24" rx="4" fill="#e74c3c"/><text x="18" y="125" fill="#fff" font-weight="700">P mécanique</text><text x="300" y="148" fill="#e74c3c" text-anchor="end">− P<tspan dy="3" font-size="9">jr</tspan><tspan dy="-3"></tspan> = g × P<tspan dy="3" font-size="9">tr</tspan><tspan dy="-3"></tspan> (rotor)</text>
 <rect x="10" y="160" width="230" height="24" rx="5" fill="#27ae60"/><rect x="240" y="160" width="12" height="24" rx="3" fill="#e74c3c"/><text x="18" y="177" fill="#fff" font-weight="700">P utile (sur l'arbre)</text><text x="300" y="198" fill="#e74c3c" text-anchor="end">− pertes mécaniques</text></svg><div class="vcap">Comme de l'eau dans un tuyau qui fuit : la puissance arrive du réseau (P<sub>a</sub>) et perd un peu à chaque étape (<b style="color:#e74c3c">en rouge</b>). Ce qui reste au bout, c'est <b style="color:#27ae60">P<sub>u</sub></b>. Rendement : <b>η = P<sub>u</sub> / P<sub>a</sub></b>.</div>`,
  vitesse: String.raw`<svg class="viz" viewBox="0 0 320 120" font-family="Roboto,Arial,sans-serif" font-size="12"><text x="10" y="22" fill="#2980b9" font-weight="700">Champ tournant : n<tspan dy="3" font-size="9">s</tspan><tspan dy="-3"></tspan> = 1500 tr/min</text><rect x="10" y="28" width="290" height="22" rx="5" fill="#2980b9"/>
 <text x="10" y="78" fill="#f39c12" font-weight="700">Rotor : n = 1440 tr/min</text><rect x="10" y="84" width="250" height="22" rx="5" fill="#f39c12"/>
 <rect x="260" y="84" width="40" height="22" rx="4" fill="none" stroke="#e74c3c" stroke-width="2" stroke-dasharray="4 3"/><text x="280" y="76" fill="#e74c3c" text-anchor="middle" font-weight="700">écart</text></svg><div class="vcap">Le rotor court toujours <b>un peu derrière</b> le champ (écart exagéré sur le dessin). Le glissement, c'est ce retard en proportion : <b>g = écart / n<sub>s</sub></b> = 60 / 1500 = 4 %.</div>`,
  couplage: String.raw`<svg class="viz" viewBox="0 0 320 170" font-family="Roboto,Arial,sans-serif" font-size="12">
  <line x1="80" y1="90" x2="80" y2="40" stroke="#2980b9" stroke-width="3"/><line x1="80" y1="90" x2="38" y2="115" stroke="#2980b9" stroke-width="3"/><line x1="80" y1="90" x2="122" y2="115" stroke="#2980b9" stroke-width="3"/>
  <rect x="72" y="52" width="16" height="22" rx="3" fill="#fff" stroke="#2980b9" stroke-width="2"/>
  <circle cx="80" cy="90" r="4" fill="#2c3e50"/>
  <text x="74" y="32" fill="#2c3e50" >L1</text><text x="18" y="124" fill="#2c3e50" >L2</text><text x="126" y="124" fill="#2c3e50" >L3</text>
  <text x="80" y="145" fill="#2c3e50" text-anchor="middle" font-weight="700">Étoile (Y)</text><text x="80" y="162" fill="#2980b9" text-anchor="middle" font-weight="700">V = U / √3 = 230 V</text>
  <polygon points="240,40 197,115 283,115" fill="none" stroke="#f39c12" stroke-width="3"/>
  <rect x="232" y="104" width="16" height="22" rx="3" fill="#fff" stroke="#f39c12" stroke-width="2" transform="rotate(90 240 115)"/>
  <text x="234" y="32" fill="#2c3e50" >L1</text><text x="178" y="124" fill="#2c3e50" >L2</text><text x="288" y="124" fill="#2c3e50" >L3</text>
  <text x="240" y="145" fill="#2c3e50" text-anchor="middle" font-weight="700">Triangle (Δ)</text><text x="240" y="162" fill="#f39c12" text-anchor="middle" font-weight="700">V = U = 400 V</text></svg><div class="vcap">Le petit rectangle = un enroulement. En <b>étoile</b>, il est entre une phase et le point milieu : il reçoit <b>230 V</b>. En <b>triangle</b>, il est entre deux phases : il reçoit <b>400 V</b>. On choisit le couplage qui donne à l'enroulement <b>sa</b> tension (la petite valeur de la plaque).</div>`,
  couplageC: String.raw`<svg class="viz" viewBox="0 0 320 170" font-family="Roboto,Arial,sans-serif" font-size="12">
  <line x1="80" y1="90" x2="80" y2="40" stroke="#2980b9" stroke-width="3"/><line x1="80" y1="90" x2="38" y2="115" stroke="#2980b9" stroke-width="3"/><line x1="80" y1="90" x2="122" y2="115" stroke="#2980b9" stroke-width="3"/>
  <rect x="72" y="52" width="16" height="22" rx="3" fill="#fff" stroke="#2980b9" stroke-width="2"/>
  <circle cx="80" cy="90" r="4" fill="#2c3e50"/>
  <text x="74" y="32" fill="#2c3e50" >L1</text><text x="18" y="124" fill="#2c3e50" >L2</text><text x="126" y="124" fill="#2c3e50" >L3</text>
  <text x="80" y="145" fill="#2c3e50" text-anchor="middle" font-weight="700">Étoile (Y)</text><text x="80" y="162" fill="#2980b9" text-anchor="middle" font-weight="700">V = U / √3 = 230 V</text>
  <polygon points="240,40 197,115 283,115" fill="none" stroke="#f39c12" stroke-width="3"/>
  <rect x="232" y="104" width="16" height="22" rx="3" fill="#fff" stroke="#f39c12" stroke-width="2" transform="rotate(90 240 115)"/>
  <text x="234" y="32" fill="#2c3e50" >L1</text><text x="178" y="124" fill="#2c3e50" >L2</text><text x="288" y="124" fill="#2c3e50" >L3</text>
  <text x="240" y="145" fill="#2c3e50" text-anchor="middle" font-weight="700">Triangle (Δ)</text><text x="240" y="162" fill="#f39c12" text-anchor="middle" font-weight="700">V = U = 400 V</text></svg><div class="vcap">En <b>triangle</b>, chaque condensateur est entre deux phases : il a <b>400 V</b>. En <b>étoile</b>, il n'a que <b>230 V</b>. Le réactif dépend de U² : en étoile, il faut <b>3 fois plus</b> de capacité.</div>`,
  zrx: String.raw`<svg class="viz" viewBox="0 0 320 150" font-family="Roboto,Arial,sans-serif" font-size="12"><line x1="40" y1="120" x2="240" y2="120" stroke="#2980b9" stroke-width="4"/><line x1="240" y1="120" x2="240" y2="30" stroke="#e74c3c" stroke-width="4"/><line x1="40" y1="120" x2="240" y2="30" stroke="#27ae60" stroke-width="4"/>
 <rect x="228" y="108" width="12" height="12" fill="none" stroke="#2c3e50"/><text x="140" y="140" fill="#2980b9" text-anchor="middle" font-weight="700">R (résistance)</text><text x="246" y="80" fill="#e74c3c" font-weight="700" font-size="14">X</text><text x="120" y="62" fill="#27ae60" font-weight="700" font-size="15">Z</text></svg><div class="vcap">R et X sont à <b>angle droit</b> : on les combine avec Pythagore, <b>Z = √(R² + X²)</b>. En série : on additionne toutes les R, toutes les X, puis on fait Pythagore <b>une seule fois</b>.</div>`,
  ccschema: String.raw`<svg class="viz" viewBox="0 0 320 130" font-family="Roboto,Arial,sans-serif" font-size="12"><circle cx="35" cy="60" r="22" fill="#eaf2fb" stroke="#2980b9" stroke-width="2"/><text x="35" y="65" fill="#2980b9" text-anchor="middle" font-weight="700" font-size="15">U</text>
 <line x1="57" y1="60" x2="95" y2="60" stroke="#2c3e50" stroke-width="2"/><rect x="95" y="46" width="80" height="28" rx="4" fill="#fff" stroke="#2c3e50" stroke-width="2"/><text x="135" y="65" fill="#2c3e50" text-anchor="middle" font-weight="700">Z (petite)</text>
 <line x1="175" y1="60" x2="250" y2="60" stroke="#e74c3c" stroke-width="4"/><path d="M250,40 l-10,18 h14 l-10,22" fill="none" stroke="#e74c3c" stroke-width="3"/><text x="268" y="64" fill="#e74c3c" font-weight="700">défaut</text>
 <text x="160" y="108" fill="#e74c3c" text-anchor="middle" font-weight="700" font-size="14">I<tspan dy="3" font-size="9">cc</tspan><tspan dy="-3"></tspan> = U / Z → énorme !</text></svg><div class="vcap">En court-circuit, le récepteur est contourné. Il ne reste que la <b>petite impédance Z</b> du transfo et des câbles pour freiner le courant. Z minuscule → courant énorme (des milliers d'ampères).</div>`,
  ucc: String.raw`<svg class="viz" viewBox="0 0 320 130" font-family="Roboto,Arial,sans-serif" font-size="12"><text x="10" y="20" fill="#2c3e50" font-weight="700">4 % de la tension …</text><rect x="10" y="26" width="12" height="20" rx="3" fill="#f39c12"/><text x="30" y="41" fill="#f39c12" font-weight="700">… suffit pour faire passer I<tspan dy="3" font-size="9">n</tspan><tspan dy="-3"></tspan></text>
 <text x="10" y="80" fill="#2c3e50" font-weight="700">100 % de la tension …</text><rect x="10" y="86" width="290" height="20" rx="4" fill="#e74c3c"/><text x="155" y="101" fill="#fff" text-anchor="middle" font-weight="700">→ 100 / 4 = 25 × I<tspan dy="3" font-size="9">n</tspan><tspan dy="-3"></tspan> = I<tspan dy="3" font-size="9">cc</tspan><tspan dy="-3"></tspan></text></svg><div class="vcap">u<sub>cc</sub> = 4 % : transfo en court-circuit, il suffit de 4 % de la tension pour faire passer le courant nominal. À pleine tension, on a <b>100 / 4 = 25 fois plus</b> : I<sub>cc</sub> ≈ 25 × I<sub>n</sub>.</div>`,
  disj: String.raw`<svg class="viz" viewBox="0 0 320 150" font-family="Roboto,Arial,sans-serif" font-size="12"><text x="10" y="18" fill="#f39c12" font-weight="700">I<tspan dy="3" font-size="9">cc</tspan><tspan dy="-3"></tspan> présumé (le pire possible ici)</text><rect x="10" y="24" width="227" height="20" rx="4" fill="#f39c12"/><text x="244" y="39" fill="#f39c12" font-weight="700">22,7 kA</text>
 <text x="10" y="66" fill="#27ae60" font-weight="700">I<tspan dy="3" font-size="9">cu</tspan><tspan dy="-3"></tspan> du disjoncteur (ce qu'il sait couper)</text><rect x="10" y="72" width="250" height="20" rx="4" fill="#27ae60"/><text x="266" y="87" fill="#27ae60" font-weight="700">25 kA ✓</text>
 <text x="160" y="124" fill="#2c3e50" text-anchor="middle" font-weight="700" font-size="13">I<tspan dy="3" font-size="9">cu</tspan><tspan dy="-3"></tspan> doit être PLUS GRAND que I<tspan dy="3" font-size="9">cc</tspan><tspan dy="-3"></tspan></text></svg><div class="vcap">Le disjoncteur doit pouvoir couper <b>le pire courant possible</b> à l'endroit où il est installé. Si I<sub>cu</sub> était plus petit, l'arc ne s'éteindrait pas : danger.</div>`,
  boucherot: String.raw`<svg class="viz" viewBox="0 0 320 170" font-family="Roboto,Arial,sans-serif" font-size="12"><line x1="20" y1="150" x2="140" y2="150" stroke="#2980b9" stroke-width="4"/><line x1="140" y1="150" x2="140" y2="60" stroke="#e74c3c" stroke-width="4"/><line x1="140" y1="60" x2="200" y2="60" stroke="#2980b9" stroke-width="4"/>
 <line x1="20" y1="150" x2="140" y2="60" stroke="#7b8794" stroke-width="2" stroke-dasharray="5 4"/><line x1="20" y1="150" x2="200" y2="60" stroke="#27ae60" stroke-width="4"/>
 <text x="80" y="166" fill="#2980b9" text-anchor="middle">P₁ = 40</text><text x="146" y="110" fill="#e74c3c" >Q₁ = 30</text><text x="170" y="52" fill="#2980b9" text-anchor="middle">P₂ = 20</text><text x="60" y="92" fill="#7b8794" >S₁</text><text x="205" y="90" fill="#27ae60" font-weight="700">S total ≈ 67</text></svg><div class="vcap">On met les récepteurs <b>bout à bout</b> : on avance de P₁ + P₂ à l'horizontale et on monte de Q₁ + Q₂. Le chemin direct (<b style="color:#27ae60">vert</b>) est plus court que S₁ + S₂ (70) : c'est pour ça qu'on n'additionne <b>jamais les S</b>.</div>`,
  choix: String.raw`<div class="flow"><div class="fstep"><b>1. Fixe ou automatique ?</b> (on compare la batterie au transfo)<div class="frow"><span>Q<sub>c</sub> / S<sub>n</sub> ≤ 15 %</span><em>Fixe</em></div><div class="frow"><span>Q<sub>c</sub> / S<sub>n</sub> &gt; 15 %</span><em>Automatique</em></div></div>
 <div class="fstep"><b>2. Quel type ?</b> (pollution des variateurs)<div class="frow"><span>G<sub>h</sub> / S<sub>n</sub> &lt; 15 %</span><em>Classic</em></div><div class="frow"><span>15 à 25 %</span><em>Comfort</em></div><div class="frow"><span>25 à 50 %</span><em>Harmony</em></div></div></div>`,
  poles: '<div class="tbl"><table><tr><th>Paires (p)</th><th>Pôles</th><th>n<sub>s</sub> à 50 Hz</th></tr><tr><td>1</td><td>2</td><td><b>3000</b> tr/min</td></tr><tr><td>2</td><td>4</td><td><b>1500</b> tr/min</td></tr><tr><td>3</td><td>6</td><td><b>1000</b> tr/min</td></tr><tr><td>4</td><td>8</td><td><b>750</b> tr/min</td></tr></table></div><div class="vcap">Plus il y a de pôles, plus le champ tourne <b>lentement</b>. Avec 1 paire : 50 tours/s × 60 = 3000 tr/min. Ensuite, on divise par le nombre de paires.</div>'
}, chapitres: [] });
/* ajouts : suite 1 */
SITE.ajouts.electrotechnique.chapitres.push(
{ id: 'c1',
calc: 'moteur',
notions: [
  { id: 'td', titre: '✏️ Exemple complet corrigé', resume: "Toutes les grandeurs d'un moteur, pas à pas", source: 'Exercices et TD du cours', exercices: [{ titre: 'Exemple complet', enonce: 'Moteur triphasé 400 V, 4 pôles, 50 Hz, n = 1455 tr/min, I = 21 A, cos φ = 0,85. P<sub>js</sub> = 450 W, P<sub>fer</sub> = 350 W, pertes mécaniques = 200 W.', etapes: [{ q: 'Vitesse de synchronisme n<sub>s</sub> ?', r: 'n<sub>s</sub> = 120 × 50 / 4 = <span class="res">1500 tr/min</span>' }, { q: 'Glissement g ?', r: 'g = (1500 − 1455) / 1500 = 0,03 = <span class="res">3 %</span>' }, { q: 'Puissance absorbée P<sub>a</sub> ?', r: 'P<sub>a</sub> = √3 × 400 × 21 × 0,85 = <span class="res">12 367 W</span>' }, { q: 'Puissance transmise au rotor P<sub>tr</sub> ?', r: 'P<sub>tr</sub> = 12 367 − 450 − 350 = <span class="res">11 567 W</span>' }, { q: 'Pertes Joule rotor P<sub>jr</sub> ?', r: 'P<sub>jr</sub> = 0,03 × 11 567 = <span class="res">347 W</span>' }, { q: 'Puissance utile P<sub>u</sub> ?', r: 'P<sub>méc</sub> = 11 567 − 347 = 11 220 W → P<sub>u</sub> = 11 220 − 200 = <span class="res">11 020 W</span>' }, { q: 'Rendement η ?', r: 'η = 11 020 / 12 367 = <span class="res">0,891 = 89,1 %</span>' }, { q: 'Couple utile C ?', r: 'Ω = 2π × 1455 / 60 = 152,4 rad/s → C = 11 020 / 152,4 = <span class="res">72,3 N·m</span>' }], dessin: 'pertes' }] }
],
formules: { "puissances-rendement": [{ tex: String.raw`P_a = \sqrt{3} \times U \times I \times \cos\varphi`, legende: 'Réseau triphasé équilibré', variantes: [String.raw`I = \dfrac{P_a}{\sqrt{3} \times U \times \cos\varphi}`, String.raw`\cos\varphi = \dfrac{P_a}{\sqrt{3} \times U \times I}`] }, { tex: String.raw`P_a = U \times I \times \cos\varphi`, legende: 'Monophasé', variantes: [String.raw`I = \dfrac{P_a}{U \times \cos\varphi}`, String.raw`\cos\varphi = \dfrac{P_a}{U \times I}`] }, { tex: String.raw`\eta = \dfrac{P_u}{P_a}`, legende: 'Rendement (valeur décimale)', variantes: [String.raw`P_u = \eta \times P_a`, String.raw`P_a = \dfrac{P_u}{\eta}`] }, { tex: String.raw`\eta\,(\%) = \dfrac{P_u}{P_a} \times 100`, legende: 'Rendement en pourcentage' }] },
variantes: { "vitesse-glissement": { "0": [String.raw`f = \dfrac{n_s \times p}{60}`, String.raw`p = \dfrac{60 \times f}{n_s}`], "1": [String.raw`N_p = \dfrac{120 \times f}{n_s}`, String.raw`f = \dfrac{n_s \times N_p}{120}`], "2": [String.raw`n_s - n = g \times n_s`], "4": [String.raw`n_s = \dfrac{n}{1 - g}`, String.raw`g = 1 - \dfrac{n}{n_s}`] }, couple: { "0": [String.raw`n = \dfrac{60 \times \Omega}{2 \times \pi}`], "1": [String.raw`C = \dfrac{P_{\text{méc}}}{\Omega}`, String.raw`\Omega = \dfrac{P_{\text{méc}}}{C}`], "2": [String.raw`P_u = C \times \Omega`, String.raw`\Omega = \dfrac{P_u}{C}`], "3": [String.raw`P_u\,(\text{kW}) = \dfrac{C \times n}{9550}`, String.raw`n = \dfrac{9550 \times P_u\,(\text{kW})}{C}`] }, couplage: { "0": [String.raw`U = \sqrt{3} \times V`], "1": [String.raw`J = \dfrac{I}{\sqrt{3}}`] }, pertes: { "1": [String.raw`P_u = P_a - \text{pertes totales}`], "2": [String.raw`J = \sqrt{\dfrac{P_{Js}}{3 \times R_{\text{phase}}}}`], "4": [String.raw`P_{tr} = \dfrac{P_{Jr}}{g}`, String.raw`g = \dfrac{P_{Jr}}{P_{tr}}`] } },
schemas: { "vitesse-glissement": ['poles', 'vitesse'], pertes: ['pertes'], couplage: ['couplage'] },
pieges: { "puissances-rendement": ["La puissance écrite sur la plaque du moteur est P<sub>u</sub> (utile, sur l'arbre), pas P<sub>a</sub>. Pour le bilan électrique : P<sub>a</sub> = P<sub>u</sub> / η."], pertes: ["Si l'énoncé donne la résistance mesurée <b>entre deux bornes</b>, la formule de P<sub>Js</sub> change : suis la méthode du cours."] },
quiz: [
  { type: 'num', question: "Calcule la vitesse de synchronisme n<sub>s</sub> du moteur, c'est-à-dire la vitesse du champ tournant.", donnees: ['Fréquence du réseau : f = 50 Hz', 'Nombre de paires de pôles : p = 2'], reponse: 1500, unite: 'tr/min', indice: 'n<sub>s</sub> = 60 × f / p', explication: 'n<sub>s</sub> = 60 × 50 / 2 = <b>1500 tr/min</b>', plus: "Le stator crée un champ magnétique qui tourne au rythme du réseau. Avec une seule paire de pôles, il fait 50 tours par seconde, soit 50 × 60 = 3000 tr/min. Chaque paire de pôles en plus divise cette vitesse : avec 2 paires, le champ ne fait qu'un demi-tour par période, d'où 1500 tr/min. Le « 60 » sert juste à passer des tours par seconde aux tours par minute.", dessin: 'poles' },
  { type: 'qcm', question: 'La plaque indique « 4 pôles ». Quelle est la vitesse de synchronisme n<sub>s</sub> ?', donnees: ['Fréquence : f = 50 Hz', 'Nombre <b>total</b> de pôles : N<sub>p</sub> = 4'], choix: ['1500 tr/min', '750 tr/min', '3000 tr/min', '1000 tr/min'], bonne: 0, indice: 'n<sub>s</sub> = 120 × f / N<sub>p</sub>  (ou 60 × f / p, avec p = N<sub>p</sub> / 2)', explication: 'n<sub>s</sub> = 120 × 50 / 4 = <b>1500 tr/min</b>', plus: 'Un pôle nord et un pôle sud forment une paire : 4 pôles = 2 paires. La formule avec 120 utilise le nombre total de pôles (120 = 60 × 2). Le piège : faire 60 × 50 / 4 = 750 tr/min, en prenant les pôles pour des paires.', dessin: 'poles' },
  { type: 'num', question: 'Calcule le glissement g du moteur, en pourcentage.', donnees: ['Vitesse de synchronisme : n<sub>s</sub> = 1500 tr/min', 'Vitesse réelle du rotor : n = 1440 tr/min'], reponse: 4, unite: '%', indice: 'g = (n<sub>s</sub> − n) / n<sub>s</sub>, puis × 100 pour avoir des %', explication: 'g = (1500 − 1440) / 1500 = 60 / 1500 = 0,04 → <b>4 %</b>', plus: "Le rotor tourne toujours un peu moins vite que le champ. C'est ce retard qui crée des courants induits dans le rotor, donc le couple. S'il tournait exactement à n<sub>s</sub>, il n'y aurait plus d'induction, donc plus de couple. Le glissement mesure ce retard par rapport à n<sub>s</sub>. En charge normale, il vaut en général entre 2 et 6 %.", dessin: 'vitesse' },
  { type: 'num', question: 'Calcule la vitesse réelle n du rotor.', donnees: ['Vitesse de synchronisme : n<sub>s</sub> = 3000 tr/min', 'Glissement : g = 3 %'], reponse: 2910, unite: 'tr/min', indice: 'n = n<sub>s</sub> × (1 − g), avec g en décimal', explication: 'g = 3 % = 0,03 → n = 3000 × (1 − 0,03) = 3000 × 0,97 = <b>2910 tr/min</b>', plus: 'On part de g = (n<sub>s</sub> − n) / n<sub>s</sub> et on isole n : n<sub>s</sub> − n = g × n<sub>s</sub>, donc n = n<sub>s</sub> × (1 − g). Pense à convertir 3 % en 0,03 avant de calculer.', dessin: 'vitesse' },
  { type: 'num', question: "Calcule le glissement g, en %. Il faut d'abord trouver n<sub>s</sub>.", donnees: ['Moteur à 6 pôles (au total)', 'Fréquence : f = 50 Hz', 'Vitesse du rotor : n = 960 tr/min'], reponse: 4, unite: '%', indice: '1) n<sub>s</sub> = 120 × f / N<sub>p</sub>   2) g = (n<sub>s</sub> − n) / n<sub>s</sub>', explication: 'n<sub>s</sub> = 120 × 50 / 6 = 1000 tr/min → g = (1000 − 960) / 1000 = 0,04 → <b>4 %</b>', plus: "Pour vérifier : n doit être juste en dessous de n<sub>s</sub>. 960 tr/min est proche de 1000 : c'est cohérent. Si tu avais trouvé n<sub>s</sub> = 500 (confusion entre pôles et paires), n serait plus grand que n<sub>s</sub>, ce qui est impossible pour un moteur.", dessin: 'vitesse' },
  { type: 'num', question: 'Calcule la puissance électrique absorbée P<sub>a</sub> par le moteur, en kW.', donnees: ['Puissance utile (sur la plaque) : P<sub>u</sub> = 15 kW', 'Rendement : η = 90 %'], reponse: 16.67, unite: 'kW', indice: 'η = P<sub>u</sub> / P<sub>a</sub>  →  P<sub>a</sub> = P<sub>u</sub> / η', explication: 'P<sub>a</sub> = 15 / 0,90 = <b>16,67 kW</b>', plus: "Le moteur reçoit de l'énergie électrique (P<sub>a</sub>) et fournit de l'énergie mécanique (P<sub>u</sub>). Une partie se perd en chaleur (pertes Joule, pertes fer, frottements). P<sub>a</sub> est donc toujours plus grande que P<sub>u</sub>. Si tu trouves P<sub>a</sub> < P<sub>u</sub>, c'est que tu as multiplié au lieu de diviser.", dessin: 'pertes' },
  { type: 'num', question: 'Calcule la puissance électrique absorbée P<sub>a</sub> par ce moteur triphasé, en W.', donnees: ['Tension entre phases : U = 400 V', 'Courant de ligne : I = 30 A', 'Facteur de puissance : cos φ = 0,85'], reponse: 17667, unite: 'W', indice: 'P<sub>a</sub> = √3 × U × I × cos φ', explication: 'P<sub>a</sub> = 1,732 × 400 × 30 × 0,85 ≈ <b>17 667 W</b> (≈ 17,7 kW)', plus: "En triphasé équilibré, la puissance totale vaut 3 fois celle d'une phase : 3 × V × I × cos φ. Comme V = U / √3, ça donne √3 × U × I × cos φ. Le cos φ indique la part du courant qui produit réellement de la puissance active." },
  { type: 'num', question: 'Calcule le rendement η du moteur, en %.', donnees: ['Puissance absorbée : P<sub>a</sub> = 12 kW', 'Puissance utile : P<sub>u</sub> = 10,5 kW'], reponse: 87.5, unite: '%', indice: 'η = P<sub>u</sub> / P<sub>a</sub>', explication: 'η = 10,5 / 12 = 0,875 → <b>87,5 %</b>', plus: "Le rendement est toujours inférieur à 1 (100 %). Ici, 1,5 kW sont perdus en chaleur et en frottements. La puissance utile va toujours en haut de la fraction, l'absorbée en bas.", dessin: 'pertes' },
  { type: 'num', question: 'Convertis la vitesse du rotor en vitesse angulaire Ω, en rad/s.', donnees: ['Vitesse : n = 1450 tr/min'], reponse: 151.8, unite: 'rad/s', indice: 'Ω = 2 × π × n / 60', explication: 'Ω = 2 × 3,1416 × 1450 / 60 ≈ <b>151,8 rad/s</b>', plus: "Un tour complet = 2π radians, et une minute = 60 secondes. On a besoin de Ω pour le couple, car la formule P = C × Ω ne marche qu'avec Ω en rad/s." },
  { type: 'num', question: "Calcule le couple utile C sur l'arbre du moteur, en N·m.", donnees: ['Puissance utile : P<sub>u</sub> = 11 kW', 'Vitesse : n = 1460 tr/min'], reponse: 71.95, unite: 'N·m', indice: 'C = 9550 × P<sub>u</sub>(kW) / n   ou   C = P<sub>u</sub>(W) / Ω', explication: 'C = 9550 × 11 / 1460 ≈ <b>72 N·m</b> (vérification : Ω = 152,9 rad/s → 11 000 / 152,9 ≈ 71,9)', plus: 'Le 9550 vient de 60 × 1000 / (2π) : il regroupe la conversion des kW en W et des tr/min en rad/s. Les deux formules donnent donc le même résultat. Attention aux unités : kW avec 9550, W avec Ω.' },
  { type: 'qcm', question: 'La plaque du moteur indique 230 V / 400 V. Le réseau est en 3 × 400 V. Quel couplage faut-il faire ?', donnees: ['Plaque : 230 V Δ / 400 V Y', 'Réseau : U = 400 V entre phases'], choix: ['Étoile (Y)', 'Triangle (Δ)', 'Les deux conviennent', 'Aucun, le moteur est incompatible'], bonne: 0, indice: 'Un enroulement supporte la plus petite tension de la plaque (ici 230 V). En étoile : V = U / √3.', explication: 'En étoile : V = 400 / 1,732 = 230 V. Chaque enroulement reçoit ses 230 V → <b>étoile</b>.', plus: "En triangle, chaque enroulement serait directement entre deux phases, donc sous 400 V au lieu de 230 V : il chaufferait et grillerait. Règle : si le réseau correspond à la GRANDE tension de la plaque → étoile ; s'il correspond à la PETITE → triangle.", dessin: 'couplage' },
  { type: 'qcm', question: 'La plaque indique 400 V / 690 V. Le réseau est en 3 × 400 V. Quel couplage faut-il faire ?', donnees: ['Plaque : 400 V Δ / 690 V Y', 'Réseau : U = 400 V entre phases'], choix: ['Triangle (Δ)', 'Étoile (Y)', 'Les deux conviennent', 'Aucun'], bonne: 0, indice: "L'enroulement supporte 400 V (la petite tension). En triangle : V = U.", explication: "En triangle, V = U = 400 V : exactement la tension de l'enroulement → <b>triangle</b>.", plus: "Le réseau (400 V) correspond à la petite tension de la plaque, donc triangle. C'est ce type de moteur qu'on peut démarrer en étoile-triangle : en étoile au démarrage (chaque enroulement sous 230 V, courant réduit), puis en triangle en marche normale.", dessin: 'couplage' },
  { type: 'num', question: 'Le moteur est couplé en triangle. Calcule le courant J qui circule dans un enroulement.', donnees: ['Couplage : triangle', 'Courant de ligne (mesuré sur un fil) : I = 17,3 A'], reponse: 10, unite: 'A', indice: 'En triangle : I = √3 × J  →  J = I / √3', explication: 'J = 17,3 / 1,732 ≈ <b>10 A</b>', plus: "En triangle, chaque fil de ligne alimente deux enroulements à la fois. Le courant de ligne combine deux courants d'enroulement décalés de 120°, ce qui donne √3 × J. En étoile, chaque fil n'alimente qu'un enroulement, donc I = J.", dessin: 'couplage' },
  { type: 'num', question: 'Calcule les pertes par effet Joule dans le rotor P<sub>jr</sub>, en W.', donnees: ['Puissance transmise au rotor : P<sub>tr</sub> = 10 kW', 'Glissement : g = 4 %'], reponse: 400, unite: 'W', indice: 'P<sub>jr</sub> = g × P<sub>tr</sub>', explication: 'P<sub>jr</sub> = 0,04 × 10 000 = <b>400 W</b>', plus: "La puissance qui arrive au rotor (P<sub>tr</sub>) se partage : une part g part en chaleur dans le rotor, le reste (1 − g) devient de la puissance mécanique. Plus le glissement est grand, plus le rotor chauffe : c'est pour ça qu'un moteur qui force chauffe beaucoup.", dessin: 'pertes' },
  { type: 'num', question: 'Calcule la puissance transmise au rotor P<sub>tr</sub>, en W.', donnees: ['Puissance absorbée : P<sub>a</sub> = 20 kW', 'Pertes Joule au stator : P<sub>js</sub> = 800 W', 'Pertes fer : P<sub>fer</sub> = 500 W'], reponse: 18700, unite: 'W', indice: 'P<sub>tr</sub> = P<sub>a</sub> − P<sub>js</sub> − P<sub>fer</sub>', explication: 'P<sub>tr</sub> = 20 000 − 800 − 500 = <b>18 700 W</b>', plus: "On suit la puissance depuis le réseau. Elle entre dans le stator, où elle perd les pertes Joule (dans le cuivre) et les pertes fer (dans le circuit magnétique). Ce qui reste traverse l'entrefer jusqu'au rotor : c'est P<sub>tr</sub>. Mets tout dans la même unité (W) avant de soustraire.", dessin: 'pertes' },
  { type: 'num', question: "Calcule la puissance utile P<sub>u</sub> sur l'arbre, en W.", donnees: ['Puissance transmise au rotor : P<sub>tr</sub> = 18 700 W', 'Glissement : g = 4 %', 'Pertes mécaniques (frottements, ventilation) : 300 W'], reponse: 17652, unite: 'W', indice: 'P<sub>méc</sub> = (1 − g) × P<sub>tr</sub>   puis   P<sub>u</sub> = P<sub>méc</sub> − pertes mécaniques', explication: 'P<sub>méc</sub> = 0,96 × 18 700 = 17 952 W → P<sub>u</sub> = 17 952 − 300 = <b>17 652 W</b>', plus: "Dans le rotor, on retire d'abord les pertes Joule rotor (g × P<sub>tr</sub> = 748 W). Il reste la puissance mécanique développée. Ensuite, une partie se perd en frottements et dans le ventilateur : ce qui reste est P<sub>u</sub>, disponible sur l'arbre.", dessin: 'pertes' },
  { type: 'qcm', question: 'Parmi ces formules, laquelle donne les pertes Joule dans le stator P<sub>js</sub> ?', choix: ['3 × R<sub>phase</sub> × J²', 'g × P<sub>tr</sub>', 'P<sub>a</sub> − P<sub>u</sub>', '(1 − g) × P<sub>tr</sub>'], bonne: 0, indice: 'Effet Joule = R × I², dans chacun des 3 enroulements.', explication: "<b>P<sub>js</sub> = 3 × R<sub>phase</sub> × J²</b> (R d'un enroulement, J le courant qui le traverse).", plus: "Les autres réponses sont d'autres grandeurs : g × P<sub>tr</sub> = pertes Joule rotor ; P<sub>a</sub> − P<sub>u</sub> = toutes les pertes réunies ; (1 − g) × P<sub>tr</sub> = puissance mécanique développée. Le 3 vient des 3 enroulements identiques.", dessin: 'pertes' }
] }
);
/* ajouts : suite 2 */
SITE.ajouts.electrotechnique.chapitres.push(
{ id: 'c2',
calc: 'chute',
notions: [
  { id: 'norme', titre: 'Limites de la norme et budget de chute', resume: 'ΔU<sub>AC</sub> = ΔU<sub>AB</sub> + ΔU<sub>BC</sub>', source: 'Cours + TD chutes de tension', explication: String.raw`<p>La norme fixe une chute <b>maximale entre l'origine de l'installation et le récepteur</b>. Elle dépend du type d'abonné et du récepteur :</p>
<table><tr><th></th><th>Éclairage</th><th>Autres usages (moteurs)</th></tr>
<tr><td>Abonné réseau BT public</td><td>3 %</td><td>5 %</td></tr>
<tr><td>Abonné propriétaire de son poste HTA/BT</td><td>6 %</td><td>8 %</td></tr></table>
<p>Vois cette limite comme un <b>budget</b> pour toute la ligne : le tronçon amont AB en consomme déjà une partie, il ne reste que la différence pour le tronçon BC.</p>`, formules: [{ tex: String.raw`\Delta U_{AC} = \Delta U_{AB} + \Delta U_{BC}`, legende: 'La chute totale est la somme des chutes de chaque tronçon', variantes: [String.raw`\Delta U_{BC} = \Delta U_{AC} - \Delta U_{AB}`, String.raw`\Delta U_{AB} = \Delta U_{AC} - \Delta U_{BC}`] }, { tex: String.raw`\Delta U_{BC\,\max} = \Delta U_{AC\,\max} - \Delta U_{AB}`, legende: "Ce qu'il reste pour le dernier tronçon" }], pieges: ['Toujours <b>ajouter ΔU<sub>AB</sub></b> avant de conclure sur ΔU<sub>AC</sub> : comparer ΔU<sub>BC</sub> seul à la limite est faux.', 'Éclairage ou moteur ? Réseau public ou poste HTA/BT ? Ça change la limite (3, 5, 6 ou 8 %).'] },
  { id: 'tableaux', titre: 'Méthode des tableaux (100 m et Ku)', resume: 'Lire la chute dans un tableau puis faire une proportion', source: 'TD chutes de tension', explication: String.raw`<p><b>Tableau type 1</b> : chute en % pour <b>100 m</b> de câble (400 V, cos φ = 0,85). On lit à la ligne du courant et à la colonne de la section, puis on fait une règle de trois avec la longueur.</p>
<p><b>Tableau type 2</b> : coefficient K<sub>u</sub> en V/(A·km), selon la section, mono ou tri, force motrice ou éclairage. Sur une même ligne, Cu 10 mm² = Alu 16 mm² (même K<sub>u</sub>).</p>
<p>Si on ne trouve pas le courant exact dans le tableau, on prend la ligne <b>juste au-dessus</b>. Pour une section, on prend la section normalisée juste au-dessus : 1,5 – 2,5 – 4 – 6 – 10 – 16 – 25 – 35 – 50 – 70 – 95…</p>`, formules: [{ tex: String.raw`I_B = K_u \times I_n`, legende: "Courant d'emploi (K<sub>u</sub> = coefficient d'utilisation, ex. 0,9)", variantes: [String.raw`I_n = \dfrac{I_B}{K_u}`, String.raw`K_u = \dfrac{I_B}{I_n}`] }, { tex: String.raw`\Delta U(L) = \Delta U_{100\,\text{m}} \times \dfrac{L}{100}`, legende: 'Tableau type 1 : proportion avec la longueur (L en m)', variantes: [String.raw`L = \dfrac{\Delta U}{\Delta U_{100\,\text{m}}} \times 100`] }, { tex: String.raw`\Delta U\,(\text{V}) = K_u \times I_B \times L\,(\text{km})`, legende: 'Tableau type 2 : K<sub>u</sub> en V/(A·km)', variantes: [String.raw`L = \dfrac{\Delta U}{K_u \times I_B}`, String.raw`I_B = \dfrac{\Delta U}{K_u \times L}`] }, { tex: String.raw`L_{\max} = \dfrac{\Delta U\%_{\max}}{\Delta U\%_{100\,\text{m}}} \times 100`, legende: 'Longueur maximale avec une section donnée' }], pieges: ["Il y a deux « K<sub>u</sub> » différents : le coefficient d'utilisation (I<sub>B</sub> = K<sub>u</sub> × I<sub>n</sub>) et le coefficient du tableau 2 (en V/A/km)."] },
  { id: 'td', titre: '✏️ TD corrigés (TD1 à TD3)', resume: 'Réseau public, poste HTA/BT, tableaux', source: 'Exercices et TD du cours', exercices: [{ titre: 'TD1 — Réseau public, cuivre, moteur 22,5 A, 6 mm², 130 m', enonce: '', etapes: [{ q: 'Chute ΔU<sub>AC</sub> imposée par la norme, et ΔU<sub>BC</sub> maximal ?', r: 'réseau public + moteur → ΔU<sub>AC max</sub> = <span class="res">5 %</span> ; ΔU<sub>BC max</sub> = 5 − 1,5 = <span class="res">3,5 %</span>' }, { q: 'Véritable valeur de ΔU<sub>BC</sub> (avec le tableau) ?', r: 'tableau, ligne 25 A (au-dessus de 22,5 A), colonne 6 mm² → 3,3 % pour 100 m → 3,3 × 130/100 = <span class="res">4,29 %</span>' }, { q: 'En déduire ΔU<sub>AC</sub> et comparer à la norme.', r: 'ΔU<sub>AC</sub> = 1,5 + 4,29 = <span class="res">5,79 %</span> <span class="bad">&gt; 5 % → hors norme</span>' }, { q: 'Montrer que passer de 6 à 10 mm² remet ΔU<sub>AC</sub> dans la norme.', r: '10 mm² → 2 % pour 100 m → 2,6 % pour 130 m → ΔU<sub>AC</sub> = 1,5 + 2,6 = <span class="res">4,1 % ≤ 5 % ✓</span>' }, { q: 'Longueur maximale du câble en gardant 6 mm² ?', r: 'L<sub>max</sub> = 3,5 / 3,3 × 100 ≈ <span class="res">106 m</span>' }], dessin: 'budget' }, { titre: 'TD2 — Poste HTA/BT, alu, moteur In = 20 A, Ku = 0,9, 2,5 mm², 50 m', enonce: '', etapes: [{ q: 'Chute ΔU<sub>AC</sub> imposée par la norme, et ΔU<sub>BC</sub> maximal ?', r: 'poste propriétaire + moteur → <span class="res">8 %</span> ; ΔU<sub>BC max</sub> = 8 − 4 = <span class="res">4 %</span>' }, { q: 'Calculer la véritable valeur de ΔU<sub>BC</sub> en %.', r: 'I<sub>B</sub> = 0,9 × 20 = 18 A ; R = 36/2,5 = 14,4 Ω/km ; ΔU = √3 × 18 × 0,05 × (14,4 × 0,8) ≈ <span class="res">17,96 V = 4,49 %</span>' }, { q: 'En déduire ΔU<sub>AC</sub> et comparer à la norme.', r: 'ΔU<sub>AC</sub> = 4 + 4,49 = <span class="res">8,49 %</span> <span class="bad">&gt; 8 % → hors norme</span>' }, { q: 'Passer à une âme en cuivre : est-ce dans la norme ?', r: 'cuivre : R = 22,5/2,5 = 9 Ω/km → ΔU = 11,22 V = 2,8 % → ΔU<sub>AC</sub> = <span class="res">6,8 % ✓</span>' }, { q: "Garder l'alu mais passer de 2,5 à 4 mm² : est-ce dans la norme ?", r: "alu 4 mm² : R = 36/4 = 9 Ω/km → même résultat qu'en cuivre 2,5 mm² → <span class=\"res\">6,8 % ✓</span>" }], remarque: "X × sin φ = 0,08 × 0,6 = 0,048, négligeable devant R cos φ = 11,52 : on peut l'ignorer.", dessin: 'cable' }, { titre: 'TD3 — Poste HTA/BT, alu, éclairage monophasé 36 A, 10 mm², 55 m', enonce: '', etapes: [{ q: 'Chute ΔU<sub>AC</sub> imposée par la norme, et ΔU<sub>BC</sub> maximal ?', r: 'éclairage + poste propriétaire → <span class="res">6 %</span> ; ΔU<sub>BC max</sub> = 6 − 3,5 = <span class="res">2,5 %</span>' }, { q: 'Calculer ΔU<sub>BC</sub> : ΔU<sub>AC</sub> est-il dans la norme ?', r: 'tableau 2, mono éclairage cos φ = 1, ligne Alu 10 (= Cu 6) → K<sub>u</sub> = 7,5 → ΔU = 7,5 × 36 × 0,055 = 14,85 V → 14,85/230 = <span class="res">6,46 %</span> <span class="bad">→ ΔU<sub>AC</sub> = 9,96 % &gt; 6 %</span>' }, { q: "Garder l'alu mais passer de 10 à 16 mm² : est-ce suffisant ?", r: 'Alu 16 (= Cu 10) → K<sub>u</sub> = 4,5 → 8,91 V = 3,87 % → ΔU<sub>AC</sub> = 7,37 % <span class="bad">toujours hors norme</span>' }, { q: 'Garder 10 mm² mais passer en cuivre : est-ce suffisant ?', r: 'Cu 10 mm² → même ligne, K<sub>u</sub> = 4,5 → même résultat, <span class="bad">hors norme</span>' }], dessin: 'cable' }] }
],
variantes: { definition: { "1": [String.raw`\Delta U = \dfrac{\Delta U\,(\%) \times U_{\text{référence}}}{100}`], "3": [String.raw`S = \dfrac{\rho \times L}{R}`, String.raw`L = \dfrac{R \times S}{\rho}`] }, "approx-resistive": { "0": [String.raw`S = \dfrac{2 \times \rho \times L \times I \times \cos\varphi}{\Delta U}`, String.raw`L = \dfrac{\Delta U \times S}{2 \times \rho \times I \times \cos\varphi}`], "1": [String.raw`S = \dfrac{\sqrt{3} \times \rho \times L \times I \times \cos\varphi}{\Delta U}`, String.raw`L = \dfrac{\Delta U \times S}{\sqrt{3} \times \rho \times I \times \cos\varphi}`] }, "r-et-x": { "0": [String.raw`L \approx \dfrac{\Delta U}{2 \times I \times (R' \cos\varphi + X' \sin\varphi)}`], "1": [String.raw`L \approx \dfrac{\Delta U}{\sqrt{3} \times I \times (R' \cos\varphi + X' \sin\varphi)}`] } },
schemas: { definition: ['cable', 'section'], "approx-resistive": ['allerretour'], norme: ['budget'], tableaux: ['longueur'] },
pieges: { definition: ['Dans les formules avec des Ω/km, la longueur est en <b>km</b> : 55 m = 0,055 km.', 'ΔU % : on divise par <b>230 V</b> en monophasé phase-neutre, par <b>400 V</b> en triphasé.'] },
quiz: [
  { type: 'qcm', question: 'Quelle chute de tension maximale la norme autorise-t-elle pour ce départ ?', donnees: ['Abonné alimenté par le réseau public BT (Enedis)', 'Récepteur : moteur (« autres usages »)'], choix: ['5 %', '3 %', '8 %', '6 %'], bonne: 0, indice: "Réseau public : 3 % pour l'éclairage, 5 % pour les autres usages.", explication: 'Réseau public + moteur → <b>5 %</b>.', plus: "Un moteur supporte un peu plus de chute de tension qu'un éclairage, d'où une limite plus large. Un abonné qui possède son propre transformateur a droit à plus (6 et 8 %), car la chute dans son transformateur et ses câbles est à sa charge.", dessin: 'budget' },
  { type: 'qcm', question: 'Quelle chute de tension maximale la norme autorise-t-elle pour ce départ ?', donnees: ['Abonné propriétaire de son poste de transformation HTA/BT', 'Récepteur : éclairage'], choix: ['6 %', '8 %', '3 %', '5 %'], bonne: 0, indice: "Poste HTA/BT : 6 % pour l'éclairage, 8 % pour les autres usages.", explication: 'Poste privé + éclairage → <b>6 %</b>.', plus: "L'éclairage est le plus sensible : une baisse de tension se voit tout de suite (lumière plus faible, scintillement, tubes qui ne s'allument pas). Sa limite est donc toujours la plus stricte.", dessin: 'budget' },
  { type: 'num', question: "Il y a déjà une chute de tension entre A (l'origine) et B (le tableau). Quelle chute maximale reste-t-il pour le câble BC ?", donnees: ['Limite de la norme entre A et C : 5 %', 'Chute déjà présente entre A et B : ΔU<sub>AB</sub> = 1,5 %'], reponse: 3.5, unite: '%', indice: 'ΔU<sub>AC</sub> = ΔU<sub>AB</sub> + ΔU<sub>BC</sub>  →  ΔU<sub>BC max</sub> = ΔU<sub>AC max</sub> − ΔU<sub>AB</sub>', explication: 'ΔU<sub>BC max</sub> = 5 − 1,5 = <b>3,5 %</b>', plus: "Les chutes de tension s'additionnent le long de la ligne. La norme fixe un « budget » total entre A et le récepteur. Ce qui est déjà consommé en amont (AB) n'est plus disponible pour le dernier câble (BC).", dessin: 'budget' },
  { type: 'num', question: 'Le tableau donne la chute de tension pour 100 m de câble. Calcule la chute pour la longueur réelle du câble, en %.', donnees: ['Valeur lue dans le tableau : 3,3 % pour 100 m', 'Longueur réelle du câble : L = 130 m'], reponse: 4.29, unite: '%', indice: 'La chute est proportionnelle à la longueur : ΔU = ΔU<sub>(100 m)</sub> × L / 100', explication: 'ΔU = 3,3 × 130 / 100 = <b>4,29 %</b>', plus: "La résistance d'un câble augmente avec sa longueur (R = ρL/S). Deux fois plus long = deux fois plus de résistance = deux fois plus de chute. C'est donc une règle de trois.", dessin: 'longueur' },
  { type: 'qcm', question: 'La chute de tension totale entre A et C respecte-t-elle la norme ?', donnees: ['ΔU<sub>AB</sub> = 1,5 %', 'ΔU<sub>BC</sub> = 4,29 %', 'Limite de la norme : 5 %'], choix: ['Non : ΔU<sub>AC</sub> = 5,79 %', 'Oui : ΔU<sub>AC</sub> = 4,29 %', 'Oui : ΔU<sub>AC</sub> = 2,79 %', 'Oui : ΔU<sub>AC</sub> = 5,79 %'], bonne: 0, indice: 'ΔU<sub>AC</sub> = ΔU<sub>AB</sub> + ΔU<sub>BC</sub>, puis on compare à la limite.', explication: 'ΔU<sub>AC</sub> = 1,5 + 4,29 = 5,79 % > 5 % → <b>hors norme</b>.', plus: "C'est l'erreur de ton TD1 : regarder seulement ΔU<sub>BC</sub> (4,29 %, sous 5 %) et conclure « conforme ». Il faut toujours ajouter la partie amont avant de comparer à la limite.", dessin: 'budget' },
  { type: 'num', question: 'Quelle longueur maximale peut avoir le câble BC sans dépasser la limite ?', donnees: ['Chute maximale autorisée pour BC : 3,5 %', 'Tableau : 3,3 % pour 100 m de ce câble'], reponse: 106, unite: 'm', indice: 'Règle de trois : L<sub>max</sub> = ΔU<sub>max</sub> / ΔU<sub>(100 m)</sub> × 100', explication: 'L<sub>max</sub> = 3,5 / 3,3 × 100 ≈ <b>106 m</b>', plus: 'Chaque tranche de 100 m « coûte » 3,3 %. Avec un budget de 3,5 %, on peut aller un peu au-delà de 100 m : 3,5 / 3,3 = 1,06 tranche, soit 106 m. Au-delà, il faudrait une section plus grosse.', dessin: 'longueur' },
  { type: 'num', question: "Calcule le courant d'emploi I<sub>B</sub> du moteur, c'est-à-dire le courant qu'il consomme en fonctionnement.", donnees: ['Courant nominal (plaque) : I<sub>n</sub> = 20 A', "Coefficient d'utilisation : K<sub>u</sub> = 0,9"], reponse: 18, unite: 'A', indice: 'I<sub>B</sub> = K<sub>u</sub> × I<sub>n</sub>', explication: 'I<sub>B</sub> = 0,9 × 20 = <b>18 A</b>', plus: "Un moteur ne tourne pas toujours à pleine charge. K<sub>u</sub> = 0,9 veut dire qu'il fonctionne en moyenne à 90 % de sa charge nominale. Attention : ce K<sub>u</sub> n'a rien à voir avec le K<sub>u</sub> du tableau de chute de tension (en V/A/km)." },
  { type: 'num', question: 'Calcule la chute de tension ΔU dans le câble, en volts (on néglige la réactance X).', donnees: ['Circuit triphasé', 'Câble aluminium : R = 36 / S (Ω/km), section S = 2,5 mm²', 'Longueur : L = 50 m = 0,05 km', "Courant d'emploi : I<sub>B</sub> = 18 A", 'cos φ = 0,8'], reponse: 17.96, unite: 'V', indice: 'ΔU = √3 × I<sub>B</sub> × L × R × cos φ  (L en km)', explication: 'R = 36 / 2,5 = 14,4 Ω/km → ΔU = 1,732 × 18 × 0,05 × 14,4 × 0,8 ≈ <b>17,96 V</b>', plus: "C'est la loi d'Ohm (U = R × I) appliquée au câble. R est donnée par kilomètre : on multiplie par L en km pour avoir la résistance réelle. Le √3 vient du triphasé (chute entre phases). Le terme X × sin φ est négligeable ici (0,08 × 0,6 = 0,048 contre 11,52).", dessin: 'cable' },
  { type: 'num', question: 'Exprime cette chute de tension en pourcentage de la tension du réseau.', donnees: ['ΔU = 17,96 V', 'Réseau triphasé : U<sub>n</sub> = 400 V'], reponse: 4.49, unite: '%', indice: 'ΔU % = 100 × ΔU / U<sub>n</sub>', explication: 'ΔU % = 100 × 17,96 / 400 ≈ <b>4,49 %</b>', plus: 'La norme raisonne en %, pas en volts, pour pouvoir comparer des réseaux de tensions différentes. En triphasé, on divise par la tension entre phases (400 V), puisque la formule avec √3 donne une chute entre phases.', dessin: 'cable' },
  { type: 'num', question: 'Même câble, mêmes conditions, mais en cuivre. Calcule la nouvelle chute ΔU, en volts.', donnees: ['Câble cuivre : R = 22,5 / S (Ω/km), S = 2,5 mm²', 'L = 0,05 km · I<sub>B</sub> = 18 A · cos φ = 0,8 · triphasé'], reponse: 11.22, unite: 'V', indice: 'ΔU = √3 × I<sub>B</sub> × L × R × cos φ', explication: 'R = 22,5 / 2,5 = 9 Ω/km → ΔU = 1,732 × 18 × 0,05 × 9 × 0,8 ≈ <b>11,22 V</b> (soit 2,8 %)', plus: "Le cuivre conduit mieux que l'aluminium (22,5 contre 36) : à section égale, la chute est plus faible. Pour avoir le même résultat en alu, il faut une section plus grosse : 36 / 4 = 9, donc de l'alu 4 mm² vaut du cuivre 2,5 mm².", dessin: 'section' },
  { type: 'num', question: 'Avec le tableau de type 2, calcule la chute de tension ΔU, en volts.', donnees: ['Coefficient lu dans le tableau : K<sub>u</sub> = 7,5 V/(A·km)', "Courant d'emploi : I<sub>B</sub> = 36 A", 'Longueur : L = 55 m'], reponse: 14.85, unite: 'V', indice: 'ΔU = K<sub>u</sub> × I<sub>B</sub> × L, avec L en km', explication: 'L = 55 m = 0,055 km → ΔU = 7,5 × 36 × 0,055 = <b>14,85 V</b>', plus: 'Le coefficient du tableau regroupe déjà tout (résistance, réactance, cos φ, √3 ou 2) pour une section donnée. Il donne directement des volts par ampère et par kilomètre. Le piège : laisser L en mètres (tu trouverais 14 850 V !).', dessin: 'cable' },
  { type: 'num', question: "Ce circuit d'éclairage est en monophasé phase + neutre. Exprime la chute de tension en %.", donnees: ['ΔU = 14,85 V', 'Circuit monophasé phase-neutre : V<sub>n</sub> = 230 V'], reponse: 6.46, unite: '%', indice: 'ΔU % = 100 × ΔU / 230', explication: 'ΔU % = 100 × 14,85 / 230 ≈ <b>6,46 %</b>', plus: "En monophasé phase-neutre, le récepteur est alimenté sous 230 V : c'est la tension de référence. Diviser par 400 V donnerait 3,7 %, une chute qui paraîtrait faussement acceptable.", dessin: 'cable' },
  { type: 'num', question: "Calcule la résistance d'un conducteur de ce câble, en ohms.", donnees: ['Résistivité du cuivre : ρ = 0,0175 Ω·mm²/m', 'Longueur : L = 50 m', 'Section : S = 2,5 mm²'], reponse: 0.35, unite: 'Ω', indice: 'R = ρ × L / S', explication: 'R = 0,0175 × 50 / 2,5 = <b>0,35 Ω</b>', plus: 'Un câble plus long résiste plus (le courant a plus de chemin à faire), un câble plus gros résiste moins (le courant a plus de place). Avec ρ en Ω·mm²/m, on met L en mètres et S en mm² : les unités se simplifient et donnent des ohms.', dessin: 'section' },
  { type: 'qcm', question: 'Quelle section normalisée faut-il choisir pour ne pas dépasser la chute de tension autorisée ?', donnees: ['Triphasé · cuivre : ρ = 0,0175 Ω·mm²/m', 'L = 100 m · I = 40 A · cos φ = 0,85', 'Chute maximale : ΔU = 12 V (3 % de 400 V)'], choix: ['10 mm²', '6 mm²', '4 mm²', '16 mm²'], bonne: 0, indice: 'S = √3 × ρ × L × I × cos φ / ΔU, puis la section normalisée juste au-dessus', explication: 'S = 1,732 × 0,0175 × 100 × 40 × 0,85 / 12 ≈ 8,6 mm² → <b>10 mm²</b>', plus: "On isole S dans la formule de la chute de tension. 8,6 mm² n'existe pas dans le commerce : on prend la section normalisée immédiatement au-dessus. Avec 6 mm² (en dessous), on dépasserait la chute autorisée.", dessin: 'section' },
  { type: 'qcm', question: 'Dans la formule ΔU = K<sub>u</sub> × I<sub>B</sub> × L du tableau de type 2, dans quelle unité faut-il mettre la longueur L ?', choix: ['En kilomètres (km)', 'En mètres (m)', 'En millimètres (mm)', 'En centimètres (cm)'], bonne: 0, indice: "Regarde l'unité de K<sub>u</sub> : V/(A·km).", explication: 'En <b>km</b> : 55 m → 0,055 km.', plus: 'K<sub>u</sub> est en volts par ampère et par kilomètre. Pour que les « km » se simplifient, L doit être en km. Même chose pour les formules avec R et X en Ω/km.', dessin: 'cable' },
  { type: 'qcm', question: "En monophasé, la formule est ΔU = 2 × I<sub>B</sub> × L × (R cos φ + X sin φ). D'où vient le « 2 » ?", choix: ["Le courant fait l'aller (phase) et le retour (neutre)", 'Il y a deux phases', "C'est un coefficient de sécurité", 'Il vient du cos φ'], bonne: 0, indice: 'Pense au trajet complet du courant.', explication: "Le courant parcourt <b>deux conducteurs</b> : l'aller et le retour.", plus: "La chute de tension se produit dans les deux fils. Pour un câble de 50 m, le courant traverse en réalité 100 m de cuivre. En triphasé équilibré, il n'y a pas de courant de retour dans le neutre : le facteur devient √3.", dessin: 'allerretour' },
  { type: 'qcm', question: 'On remplace un câble de 6 mm² par un câble de 10 mm² (même longueur, même courant). Que devient la chute de tension ?', choix: ['Elle diminue', 'Elle augmente', 'Elle ne change pas', 'Le courant double'], bonne: 0, indice: 'R = ρ × L / S', explication: 'S augmente → R diminue → la chute <b>diminue</b>.', plus: "C'est la solution classique quand un câble est hors norme (ton TD1, Q4) : augmenter la section. On peut aussi raccourcir le câble ou passer de l'aluminium au cuivre.", dessin: 'section' }
] }
);
/* ajouts : suite 3 */
SITE.ajouts.electrotechnique.chapitres.push(
{ id: 'c3',
calc: 'cc',
notions: [
  { id: 'canalisation', titre: "Choix d'une canalisation (K et I'z)", resume: 'Coefficient K, courant fictif et section', source: 'Doc ressources + TD San Laurenzo', explication: String.raw`<ol>
<li><b>Lettre de sélection</b> selon le type de câble et le mode de pose (câbles monoconducteurs sur échelle → <b>F</b>).</li>
<li><b>Coefficient K</b> = K1 × K2 × K3 (× Kn × Ks si donnés). K1 : mode de pose ; K2 : circuits jointifs ; K3 : température et isolant.</li>
<li><b>Plusieurs couches</b> : on multiplie encore par 0,80 (2 couches), 0,73 (3 couches) ou 0,70 (4 ou 5 couches).</li>
<li><b>Courant fictif</b> : I'<sub>z</sub> = I / K, par câble si plusieurs câbles sont en parallèle.</li>
<li>Dans le tableau, ligne de la lettre, colonne de l'isolant (PR3 = PR avec 3 conducteurs chargés) : on prend la valeur <b>immédiatement supérieure</b> à I'<sub>z</sub> → section.</li>
</ol>
<p>Pour calculer le courant : entre deux phases (mono 400 V), I = P / (U × cos φ) ; en triphasé, I = P / (√3 × U × cos φ). Avec le même cos φ, on peut additionner les courants.</p>`, formules: [{ tex: String.raw`P' = P \times \left(1 + \dfrac{x}{100}\right)`, legende: 'Puissance augmentée de x % (+38 % → × 1,38)' }, { tex: String.raw`K = K_1 \times K_2 \times K_3`, legende: "× le facteur de couches s'il y en a plusieurs" }, { tex: String.raw`I_{\text{câble}} = \dfrac{I}{n_{\text{câbles}}}`, legende: 'Courant par câble quand plusieurs câbles sont en parallèle' }, { tex: String.raw`I'_z = \dfrac{I_{\text{câble}}}{K}`, legende: 'Courant fictif à comparer au tableau', variantes: [String.raw`I_{\text{câble}} = K \times I'_z`, String.raw`K = \dfrac{I_{\text{câble}}}{I'_z}`] }], pieges: ['Ne pas oublier K2 (circuits jointifs) <b>en plus</b> du facteur de couches. Exemple de TD : K = 1 × 0,80 × 0,80 × 0,71 = 0,4544.'] },
  { id: 'td', titre: '✏️ Exercices corrigés', resume: 'Transformateur et TD San Laurenzo', source: 'Exercices et TD du cours', exercices: [{ titre: 'Transformateur 630 kVA, 400 V, u<sub>cc</sub> = 4 %', enonce: '', etapes: [{ q: 'Courant nominal I<sub>n</sub> du transfo ?', r: 'I<sub>n</sub> = 630 000 / (√3 × 400) ≈ <span class="res">909 A</span>' }, { q: 'Courant de court-circuit I<sub>cc</sub> ?', r: 'I<sub>cc</sub> ≈ 909 × 100 / 4 ≈ <span class="res">22,7 kA</span>' }, { q: 'Un disjoncteur avec I<sub>cu</sub> = 25 kA convient-il ?', r: 'Disjoncteur avec I<sub>cu</sub> = 25 kA → 25 ≥ 22,7 → <span class="res">convient</span>' }], dessin: 'ucc' }, { titre: 'San Laurenzo — éclairage augmenté de 38 %', enonce: '', etapes: [{ q: 'Courant dans un pôle de QZ1a ?', r: 'QZ1a : demi-zone 80 kW × 1,38 = 110,4 kW, alimentée <b>entre deux phases</b> (mono 400 V), cos φ = 1 → I = 110 400 / 400 = <span class="res">276 A</span>' }, { q: 'Courant dans un pôle de Q1 ?', r: '610 kW × 1,38 = 841,8 kW, triphasé → I = 841 800 / (√3 × 400 × 1) ≈ <span class="res">1215 A</span>' }, { q: 'Courant dans un pôle de Qg1 ?', r: 'Qg1 : même cos φ = 1, on additionne : 1215 + 195 = <span class="res">1410 A</span>' }, { q: 'Coefficient de correction K de la canalisation C1 ?', r: 'C1 : lettre F, K1 = 1, K2 = 0,80, 2 couches 0,80, K3 (60 °C, PR) = 0,71 → K = <span class="res">0,4544</span>' }, { q: "Courant fictif I'<sub>z</sub> par câble : C1 suffit-elle ?", r: "Par câble : 1410 / 4 = 352,5 A → I'<sub>z</sub> = 352,5 / 0,4544 ≈ <span class=\"res\">776 A</span>. On compare à la valeur du tableau pour 300 mm² (lettre F, PR3) : si elle est plus petite, C1 ne suffit plus." }] }] }
],
variantes: { "ohm-impedance": { "0": [String.raw`U = R \times I`, String.raw`R = \dfrac{U}{I}`], "1": [String.raw`U = Z \times I`, String.raw`Z = \dfrac{U}{I}`], "2": [String.raw`R = \sqrt{Z^2 - X^2}`, String.raw`X = \sqrt{Z^2 - R^2}`] }, icc: { "0": [String.raw`Z = \dfrac{U}{I_{cc}}`], "1": [String.raw`Z = \dfrac{U}{\sqrt{3} \times I_{cc3}}`, String.raw`U = \sqrt{3} \times Z \times I_{cc3}`] }, transformateur: { "0": [String.raw`S_n = \sqrt{3} \times U_2 \times I_n`, String.raw`U_2 = \dfrac{S_n}{\sqrt{3} \times I_n}`], "1": [String.raw`u_{cc}\,(\%) = \dfrac{I_n \times 100}{I_{cc}}`, String.raw`I_n = \dfrac{I_{cc} \times u_{cc}\,(\%)}{100}`] }, "puissance-cc": { "0": [String.raw`U = \dfrac{S_{cc}}{\sqrt{3} \times I_{cc}}`] } },
schemas: { icc: ['ccschema'], serie: ['zrx'], "ohm-impedance": ['zrx'], transformateur: ['ucc'], protections: ['disj'] },
quiz: [
  { type: 'num', question: "Calcule l'impédance Z de ce circuit.", donnees: ['Résistance : R = 3 Ω', 'Réactance : X = 4 Ω'], reponse: 5, unite: 'Ω', indice: 'Z = √(R² + X²)', explication: 'Z = √(3² + 4²) = √25 = <b>5 Ω</b>', plus: "R et X ne s'additionnent pas directement, car ils sont décalés de 90°. On les combine comme les côtés d'un triangle rectangle (Pythagore). C'est le même principe que S² = P² + Q².", dessin: 'zrx' },
  { type: 'num', question: 'Calcule le courant de court-circuit I<sub>cc</sub> en monophasé.', donnees: ['Tension : U = 230 V', "Impédance totale jusqu'au défaut : Z = 0,5 Ω"], reponse: 460, unite: 'A', indice: 'I<sub>cc</sub> = U / Z', explication: 'I<sub>cc</sub> = 230 / 0,5 = <b>460 A</b>', plus: "Pendant un court-circuit, le récepteur est contourné : seule l'impédance des câbles et de la source limite le courant. Comme elle est très faible, le courant devient énorme. C'est la loi d'Ohm.", dessin: 'ccschema' },
  { type: 'num', question: 'Calcule le courant de court-circuit triphasé I<sub>cc3</sub>, en kA.', donnees: ['Tension entre phases : U = 400 V', "Impédance par phase jusqu'au défaut : Z = 0,01 Ω"], reponse: 23.09, unite: 'kA', indice: 'I<sub>cc3</sub> = U / (√3 × Z)', explication: 'I<sub>cc3</sub> = 400 / (1,732 × 0,01) ≈ 23 094 A ≈ <b>23,1 kA</b>', plus: 'Dans un court-circuit triphasé, chaque phase voit sa tension simple V = U / √3 = 230 V appliquée sur son impédance Z. Donc I = V / Z = U / (√3 × Z). Pour passer en kA, on divise par 1000.', dessin: 'ccschema' },
  { type: 'num', question: 'Calcule le courant nominal I<sub>n</sub> au secondaire du transformateur.', donnees: ['Puissance apparente nominale : S<sub>n</sub> = 630 kVA', 'Tension secondaire entre phases : U₂ = 400 V'], reponse: 909.3, unite: 'A', indice: 'I<sub>n</sub> = S<sub>n</sub> / (√3 × U₂)', explication: 'I<sub>n</sub> = 630 000 / (1,732 × 400) ≈ <b>909 A</b>', plus: "C'est la formule S = √3 × U × I à l'envers. Pense à convertir les kVA en VA (× 1000). C'est le courant que le transformateur peut fournir en permanence sans chauffer anormalement.", dessin: 'ucc' },
  { type: 'num', question: 'Calcule le courant de court-circuit I<sub>cc</sub> aux bornes du transformateur, en kA.', donnees: ['Courant nominal : I<sub>n</sub> = 909,3 A', 'Tension de court-circuit : u<sub>cc</sub> = 4 %'], reponse: 22.73, unite: 'kA', indice: 'I<sub>cc</sub> ≈ I<sub>n</sub> × 100 / u<sub>cc</sub>(%)', explication: 'I<sub>cc</sub> ≈ 909,3 × 100 / 4 ≈ 22 733 A ≈ <b>22,7 kA</b>', plus: "u<sub>cc</sub> = 4 % veut dire qu'il suffit de 4 % de la tension nominale pour faire circuler I<sub>n</sub> quand le secondaire est en court-circuit. Avec 100 % de la tension, le courant est 100 / 4 = 25 fois plus grand. Plus u<sub>cc</sub> est petit, plus I<sub>cc</sub> est grand.", dessin: 'ucc' },
  { type: 'num', question: 'Calcule le courant de court-circuit aux bornes de ce transformateur, en kA.', donnees: ['Puissance : S<sub>n</sub> = 1600 kVA', 'Tension secondaire : U₂ = 400 V', 'Tension de court-circuit : u<sub>cc</sub> = 6 %'], reponse: 38.49, unite: 'kA', indice: '1) I<sub>n</sub> = S<sub>n</sub> / (√3 × U₂)   2) I<sub>cc</sub> ≈ I<sub>n</sub> × 100 / u<sub>cc</sub>', explication: 'I<sub>n</sub> = 1 600 000 / (1,732 × 400) ≈ 2309 A → I<sub>cc</sub> ≈ 2309 × 100 / 6 ≈ <b>38,5 kA</b>', plus: "C'est le transformateur TR1 de San Laurenzo. On néglige ici le réseau amont, ce qui donne une valeur un peu plus forte que la réalité (le sujet indique 35,6 kA présumés en aval de Qg1).", dessin: 'ucc' },
  { type: 'qcm', question: 'La tension de court-circuit est donnée en valeur décimale : u<sub>cc</sub> = 0,06. Quelle formule faut-il utiliser ?', choix: ['I<sub>cc</sub> = I<sub>n</sub> / 0,06', 'I<sub>cc</sub> = I<sub>n</sub> × 0,06', 'I<sub>cc</sub> = I<sub>n</sub> × 100 / 0,06', 'I<sub>cc</sub> = I<sub>n</sub> / 6'], bonne: 0, indice: '0,06 = 6 %. Diviser par 6 % revient à faire × 100 / 6.', explication: '<b>I<sub>cc</sub> = I<sub>n</sub> / 0,06</b>, ce qui donne le même résultat que I<sub>n</sub> × 100 / 6.', plus: "Les deux écritures sont identiques : 100 / 6 = 1 / 0,06 ≈ 16,7. L'erreur à éviter : mélanger les deux (× 100 / 0,06 donne un résultat 100 fois trop grand).", dessin: 'ucc' },
  { type: 'num', question: "Ces impédances sont en série. Calcule l'impédance totale Z<sub>tot</sub>, en mΩ.", donnees: ['Élément 1 : R₁ = 2 mΩ, X₁ = 8 mΩ', 'Élément 2 : R₂ = 3 mΩ, X₂ = 4 mΩ'], reponse: 13, unite: 'mΩ', indice: 'R<sub>tot</sub> = R₁ + R₂ ; X<sub>tot</sub> = X₁ + X₂ ; Z<sub>tot</sub> = √(R<sub>tot</sub>² + X<sub>tot</sub>²)', explication: 'R<sub>tot</sub> = 5 mΩ, X<sub>tot</sub> = 12 mΩ → Z<sub>tot</sub> = √(25 + 144) = √169 = <b>13 mΩ</b>', plus: "L'erreur classique : calculer Z₁ = 8,25 et Z₂ = 5, puis les additionner (13,25). C'est faux en général, car les deux impédances n'ont pas le même angle. On additionne toujours R avec R et X avec X.", dessin: 'zrx' },
  { type: 'num', question: 'Calcule la puissance de court-circuit S<sub>cc</sub> en ce point, en MVA.', donnees: ['Tension : U = 400 V', 'Courant de court-circuit : I<sub>cc</sub> = 20 kA'], reponse: 13.86, unite: 'MVA', indice: 'S<sub>cc</sub> = √3 × U × I<sub>cc</sub>', explication: 'S<sub>cc</sub> = 1,732 × 400 × 20 000 ≈ 13 856 000 VA ≈ <b>13,86 MVA</b>', plus: 'La puissance de court-circuit indique la « force » du réseau en un point : plus elle est grande, plus le réseau est puissant et plus les défauts sont violents. 1 MVA = 1 000 000 VA.', dessin: 'ccschema' },
  { type: 'qcm', question: 'Quelle condition doit respecter un disjoncteur pour couper un court-circuit sans être détruit ?', choix: ['I<sub>cu</sub> ≥ I<sub>cc</sub> présumé', 'I<sub>cu</sub> ≤ I<sub>cc</sub> présumé', 'I<sub>r</sub> ≥ I<sub>cc</sub>', 'I<sub>n</sub> ≥ I<sub>cc</sub>'], bonne: 0, indice: 'I<sub>cu</sub> = pouvoir de coupure ultime.', explication: "<b>I<sub>cu</sub> ≥ I<sub>cc</sub> présumé</b> à l'endroit où il est installé.", plus: "Si le courant de court-circuit dépasse ce que le disjoncteur sait couper, l'arc électrique ne s'éteint pas : le disjoncteur peut exploser ou se souder. On compare donc son pouvoir de coupure au courant de court-circuit calculé là où il est placé.", dessin: 'disj' },
  { type: 'qcm', question: 'Ce disjoncteur peut-il être installé à cet endroit ?', donnees: ['Pouvoir de coupure du disjoncteur : I<sub>cu</sub> = 25 kA', 'Courant de court-circuit présumé à cet endroit : I<sub>cc</sub> = 28 kA'], choix: ['Non, car I<sub>cu</sub> < I<sub>cc</sub>', 'Oui', 'Oui, si I<sub>r</sub> est bien réglé', 'On ne peut pas savoir'], bonne: 0, indice: 'Il faut I<sub>cu</sub> ≥ I<sub>cc</sub>.', explication: "25 kA < 28 kA → <b>non</b>. Il faut un disjoncteur d'au moins 28 kA.", plus: "Le réglage I<sub>r</sub> n'y change rien : il protège contre les surcharges, pas contre la violence d'un court-circuit. Seul le pouvoir de coupure compte ici.", dessin: 'disj' },
  { type: 'qcm', question: 'Sur un disjoncteur, à quoi correspond le réglage I<sub>r</sub> ?', choix: ['À la protection contre les surcharges (thermique / long retard)', 'Au seuil magnétique instantané', 'Au pouvoir de coupure', 'Au courant de court-circuit'], bonne: 0, indice: 'r comme « réglage » du thermique.', explication: 'I<sub>r</sub> = <b>réglage de la protection contre les surcharges</b>.', plus: "Une surcharge, c'est un courant un peu trop fort qui dure (moteur qui force, trop d'appareils branchés). Elle fait chauffer les câbles lentement : le déclencheur thermique (long retard) coupe au bout d'un certain temps. On règle I<sub>r</sub> proche du courant d'emploi I<sub>B</sub>." },
  { type: 'qcm', question: 'Sur un disjoncteur, à quoi correspond I<sub>i</sub> (ou I<sub>m</sub>) ?', choix: ['Au seuil de déclenchement instantané (magnétique)', 'Au réglage thermique', 'Au pouvoir de coupure de service', 'Au courant nominal'], bonne: 0, indice: 'i comme « instantané », m comme « magnétique ».', explication: 'I<sub>i</sub> / I<sub>m</sub> = <b>seuil de déclenchement instantané</b>.', plus: 'Face à un court-circuit, il faut couper tout de suite. Le déclencheur magnétique réagit en quelques millisecondes dès que le courant dépasse ce seuil (souvent 5 à 10 fois I<sub>n</sub>).' },
  { type: 'qcm', question: 'Que signifie I<sub>cu</sub> ?', choix: ['Pouvoir de coupure ultime', 'Pouvoir de coupure de service', "Courant d'utilisation", 'Courant de court-circuit'], bonne: 0, indice: 'u comme « ultime ».', explication: 'I<sub>cu</sub> = <b>pouvoir de coupure ultime</b>.', plus: "I<sub>cu</sub> est le plus fort courant que le disjoncteur peut couper une fois (il peut être abîmé ensuite). I<sub>cs</sub>, le pouvoir de coupure de service, est le courant qu'il peut couper plusieurs fois en restant utilisable." },
  { type: 'num', question: "San Laurenzo : calcule le courant qui traversera un pôle du disjoncteur QZ1a après l'augmentation de puissance.", donnees: ['Demi-zone alimentée : 80 kW', "Augmentation de la puissance d'éclairage : + 38 %", 'Alimentation entre deux phases : U = 400 V', 'Lampes : cos φ = 1'], reponse: 276, unite: 'A', indice: '1) P = 80 × 1,38   2) monophasé entre phases : I = P / (U × cos φ)', explication: 'P = 80 × 1,38 = 110,4 kW → I = 110 400 / (400 × 1) = <b>276 A</b>', plus: "« Entre deux phases », c'est du monophasé sous 400 V : pas de √3. Augmenter de 38 % revient à multiplier par 1,38. Le disjoncteur QZ1a (Compact NSX 250 A) ne suffit donc plus : 276 A > 250 A." },
  { type: 'num', question: "San Laurenzo : calcule le courant qui traversera un pôle du disjoncteur d'éclairage Q1.", donnees: ["Puissance d'éclairage totale actuelle : 610 kW", 'Augmentation : + 38 %', 'Réseau triphasé équilibré : U = 400 V', 'cos φ = 1'], reponse: 1215, unite: 'A', indice: '1) P = 610 × 1,38   2) I = P / (√3 × U × cos φ)', explication: 'P = 610 × 1,38 = 841,8 kW → I = 841 800 / (1,732 × 400 × 1) ≈ <b>1215 A</b>', plus: 'Q1 alimente toutes les zones, réparties équitablement sur les trois phases : on raisonne en triphasé équilibré, avec √3.' },
  { type: 'num', question: 'San Laurenzo : calcule le courant qui traversera un pôle du disjoncteur général Qg1.', donnees: ['Courant dans Q1 (éclairage) : 1215 A', 'Courant de la ventilation : 195 A', 'Tout fonctionne avec cos φ = 1'], reponse: 1410, unite: 'A', indice: "Même cos φ partout → les courants s'additionnent directement.", explication: 'I = 1215 + 195 = <b>1410 A</b>', plus: "On peut additionner des courants seulement s'ils sont en phase (même cos φ). Sinon, il faudrait additionner les P et les Q, puis recalculer S et I. Ici, le sujet impose cos φ = 1 partout : l'addition directe est juste." },
  { type: 'num', question: 'Calcule le coefficient de correction global K de la canalisation C1.', donnees: ['K1 (mode de pose) = 1', 'K2 (circuits jointifs) = 0,80', 'Facteur pour 2 couches = 0,80', 'K3 (60 °C, isolant PR) = 0,71'], reponse: 0.4544, tol: 0.01, indice: 'K = produit de tous les facteurs', explication: 'K = 1 × 0,80 × 0,80 × 0,71 = <b>0,4544</b>', plus: "Chaque facteur traduit une condition qui empêche le câble de bien refroidir : câbles serrés, plusieurs couches, forte température ambiante. On les multiplie tous. C'est ce que ton prof a corrigé : il manquait un 0,80." },
  { type: 'num', question: "Calcule le courant fictif I'<sub>z</sub> que doit supporter chaque câble (c'est la valeur à chercher dans le tableau).", donnees: ["Courant d'emploi par phase : 1410 A", '4 câbles en parallèle par phase', 'Coefficient de correction : K = 0,4544'], reponse: 776, unite: 'A', indice: "1) courant par câble = 1410 / 4   2) I'<sub>z</sub> = courant par câble / K", explication: "1410 / 4 = 352,5 A → I'<sub>z</sub> = 352,5 / 0,4544 ≈ <b>776 A</b>", plus: "Le tableau des courants admissibles suppose des conditions idéales. Comme notre câble refroidit mal (K < 1), on fait comme s'il devait porter un courant plus fort : I'<sub>z</sub> = I / K. On cherche ensuite dans le tableau (lettre F, colonne PR3) une section qui supporte au moins cette valeur." }
] }
);
/* ajouts : suite 4 */
SITE.ajouts.electrotechnique.chapitres.push(
{ id: 'c4',
calc: 'bilan',
notions: [
  { id: 'td', titre: '✏️ TD corrigés', resume: 'Grue de port et portique Konecranes', source: 'Exercices et TD du cours', exercices: [{ titre: 'Grue de port — départs', enonce: '', etapes: [{ q: 'Départ 1 : P et Q ?', r: 'Départ 1 : S = 50 kVA, cos φ = 0,8 → P = 0,8 × 50 = <span class="res">40 kW</span> ; sin φ = 0,6 → Q = 0,6 × 50 = <span class="res">30 kvar</span>' }, { q: 'Départ 3 : P et Q ?', r: 'Départ 3 : S = 40 kVA, cos φ = 0,85 → P = <span class="res">34 kW</span> ; sin φ ≈ 0,527 → Q ≈ <span class="res">21 kvar</span>' }, { q: 'Départ moteur : P absorbée et Q ?', r: 'Moteur : P<sub>u</sub> = 15 kW, η = 0,85 → P<sub>a</sub> = 17,65 kW ; cos φ = 0,85 → tan φ = 0,62 → Q = <span class="res">10,9 kvar</span>' }, { q: "Total de l'installation ?", r: "Total : additionne toutes les P et toutes les Q, puis S = √(P² + Q²) (× le coefficient donné par l'énoncé)" }, { q: 'Courant total I<sub>total</sub> ?', r: 'I = S / (√3 × 400) : avec S = 1220 kVA → <span class="res">≈ 1761 A</span>' }], dessin: 'triangle' }, { titre: 'Portique Konecranes — bilan', enonce: '', etapes: [{ q: 'Puissance active totale P<sub>tot</sub> ?', r: 'P<sub>tot</sub> = 309 298 + 140 770 + 71 485 = <span class="res">521 553 W</span>' }, { q: 'Puissance réactive totale Q<sub>tot</sub> ?', r: 'Q<sub>tot</sub> = 197 937 + 75 996 + 36 960 = <span class="res">310 893 var</span>' }, { q: 'Puissance apparente totale S<sub>tot</sub> ?', r: 'S<sub>tot</sub> = √(521 553² + 310 893²) ≈ <span class="res">607 183 VA</span>' }, { q: "tan φ de l'ensemble ?", r: 'tan φ = 310 893 / 521 553 = <span class="res">0,596</span> (&gt; 0,4 → il faut compenser)' }], dessin: 'boucherot' }] }
],
formules: { "mono-tri": [{ tex: String.raw`S = U \times I`, legende: 'Monophasé : puissance apparente (VA)', variantes: [String.raw`I = \dfrac{S}{U}`] }, { tex: String.raw`P = U \times I \times \cos\varphi`, legende: 'Monophasé : puissance active (W)', variantes: [String.raw`I = \dfrac{P}{U \times \cos\varphi}`, String.raw`\cos\varphi = \dfrac{P}{U \times I}`] }, { tex: String.raw`Q = U \times I \times \sin\varphi`, legende: 'Monophasé : puissance réactive (var)', variantes: [String.raw`I = \dfrac{Q}{U \times \sin\varphi}`] }, { tex: String.raw`S = \sqrt{3} \times U \times I`, legende: 'Triphasé équilibré : puissance apparente (VA)', variantes: [String.raw`I = \dfrac{S}{\sqrt{3} \times U}`, String.raw`U = \dfrac{S}{\sqrt{3} \times I}`] }, { tex: String.raw`P = \sqrt{3} \times U \times I \times \cos\varphi`, legende: 'Triphasé équilibré : puissance active (W)', variantes: [String.raw`I = \dfrac{P}{\sqrt{3} \times U \times \cos\varphi}`, String.raw`\cos\varphi = \dfrac{P}{\sqrt{3} \times U \times I}`] }, { tex: String.raw`Q = \sqrt{3} \times U \times I \times \sin\varphi`, legende: 'Triphasé équilibré : puissance réactive (var)', variantes: [String.raw`I = \dfrac{Q}{\sqrt{3} \times U \times \sin\varphi}`] }], triangle: [{ tex: 'S^2 = P^2 + Q^2', legende: 'Pythagore sur le triangle des puissances', variantes: [String.raw`S = \sqrt{P^2 + Q^2}`, String.raw`P = \sqrt{S^2 - Q^2}`, String.raw`Q = \sqrt{S^2 - P^2}`] }, { tex: String.raw`P = S \times \cos\varphi`, legende: 'P à partir de S', variantes: [String.raw`S = \dfrac{P}{\cos\varphi}`, String.raw`\cos\varphi = \dfrac{P}{S}`] }, { tex: String.raw`Q = S \times \sin\varphi`, legende: 'Q à partir de S', variantes: [String.raw`S = \dfrac{Q}{\sin\varphi}`, String.raw`\sin\varphi = \dfrac{Q}{S}`] }, { tex: String.raw`Q = P \times \tan\varphi`, legende: 'Q à partir de P', variantes: [String.raw`\tan\varphi = \dfrac{Q}{P}`, String.raw`P = \dfrac{Q}{\tan\varphi}`] }], rendement: [{ tex: String.raw`\eta = \dfrac{P_{\text{utile}}}{P_{\text{absorbée}}}`, legende: 'Rendement', variantes: [String.raw`P_{\text{utile}} = \eta \times P_{\text{absorbée}}`, String.raw`P_{\text{absorbée}} = \dfrac{P_{\text{utile}}}{\eta}`] }], "plusieurs-recepteurs": [{ tex: String.raw`P_{\text{totale}} = \sum P_i`, legende: 'On additionne les P' }, { tex: String.raw`Q_{\text{totale}} = \sum Q_i`, legende: 'On additionne les Q (Q = P × tan φ pour chaque récepteur)' }, { tex: String.raw`S_{\text{totale}} = \sqrt{P_{\text{totale}}^2 + Q_{\text{totale}}^2}`, legende: 'Puis on calcule S' }, { tex: String.raw`\cos\varphi_{\text{totale}} = \dfrac{P_{\text{totale}}}{S_{\text{totale}}}`, legende: 'Facteur de puissance global', variantes: [String.raw`\tan\varphi_{\text{totale}} = \dfrac{Q_{\text{totale}}}{P_{\text{totale}}}`] }] },
variantes: { courant: { "0": [String.raw`P = U \times I \times \cos\varphi`, String.raw`\cos\varphi = \dfrac{P}{U \times I}`], "1": [String.raw`P = \sqrt{3} \times U \times I \times \cos\varphi`, String.raw`\cos\varphi = \dfrac{P}{\sqrt{3} \times U \times I}`], "2": [String.raw`S = \sqrt{3} \times U \times I`, String.raw`U = \dfrac{S}{\sqrt{3} \times I}`] } },
schemas: { triangle: ['triangle'], "plusieurs-recepteurs": ['boucherot'] },
pieges: { courant: ["Pour le courant total d'une installation, utilise <b>S</b> : I = S / (√3 × U). Avec P à la place de S (sans cos φ), le résultat est faux."] },
quiz: [
  { type: 'num', question: 'Calcule la puissance active P consommée par ce récepteur monophasé, en W.', donnees: ['Tension : U = 230 V', 'Courant : I = 10 A', 'cos φ = 0,8'], reponse: 1840, unite: 'W', indice: 'P = U × I × cos φ', explication: 'P = 230 × 10 × 0,8 = <b>1840 W</b>', plus: "U × I donne la puissance apparente S (2300 VA). Le cos φ indique la part réellement transformée en travail ou en chaleur : ici 80 %. Le reste est de l'énergie réactive, qui fait des allers-retours entre le réseau et le récepteur.", dessin: 'triangle' },
  { type: 'num', question: 'Calcule la puissance active P de ce récepteur triphasé, en W.', donnees: ['Tension entre phases : U = 400 V', 'Courant de ligne : I = 20 A', 'cos φ = 0,85'], reponse: 11778, unite: 'W', indice: 'P = √3 × U × I × cos φ', explication: 'P = 1,732 × 400 × 20 × 0,85 ≈ <b>11 778 W</b>', plus: "C'est la même formule qu'en monophasé, avec un √3 en plus parce qu'il y a trois phases et qu'on utilise la tension entre phases.", dessin: 'triangle' },
  { type: 'num', question: 'Calcule la puissance apparente S de ce même récepteur triphasé, en VA.', donnees: ['U = 400 V', 'I = 20 A'], reponse: 13856, unite: 'VA', indice: 'S = √3 × U × I', explication: 'S = 1,732 × 400 × 20 ≈ <b>13 856 VA</b>', plus: "S ne dépend pas du cos φ : c'est ce que « voit » le réseau (tension × courant). C'est S qui sert à dimensionner les câbles, les transformateurs et les disjoncteurs, car c'est le courant total qui fait chauffer.", dessin: 'triangle' },
  { type: 'num', question: 'Calcule la puissance apparente S, en kVA.', donnees: ['Puissance active : P = 40 kW', 'Puissance réactive : Q = 30 kvar'], reponse: 50, unite: 'kVA', indice: 'S = √(P² + Q²)', explication: 'S = √(40² + 30²) = √(1600 + 900) = √2500 = <b>50 kVA</b>', plus: "P, Q et S forment un triangle rectangle (le triangle des puissances) : P à l'horizontale, Q à la verticale, S est l'hypoténuse. D'où Pythagore.", dessin: 'triangle' },
  { type: 'num', question: 'Calcule le facteur de puissance cos φ.', donnees: ['P = 40 kW', 'S = 50 kVA'], reponse: 0.8, indice: 'cos φ = P / S', explication: 'cos φ = 40 / 50 = <b>0,8</b>', plus: "Dans le triangle des puissances, cos φ = côté adjacent (P) / hypoténuse (S). Plus il est proche de 1, plus l'installation est efficace : peu de réactif, donc moins de courant pour la même puissance utile.", dessin: 'triangle' },
  { type: 'num', question: 'Calcule la puissance active P, en kW.', donnees: ['Puissance apparente : S = 40 kVA', 'cos φ = 0,85'], reponse: 34, unite: 'kW', indice: 'P = S × cos φ', explication: 'P = 40 × 0,85 = <b>34 kW</b>', plus: "C'est le départ 3 de la grue de port. Pour Q, on fait Q = S × sin φ, avec sin φ = sin(arccos 0,85) ≈ 0,527, soit Q ≈ 21 kvar.", dessin: 'triangle' },
  { type: 'num', question: "Calcule tan φ pour l'ensemble du portique.", donnees: ['P<sub>totale</sub> = 521 553 W', 'Q<sub>totale</sub> = 310 893 var'], reponse: 0.596, indice: 'tan φ = Q / P', explication: 'tan φ = 310 893 / 521 553 ≈ <b>0,596</b>', plus: "tan φ indique combien de réactif on consomme pour 1 W d'actif : ici 0,596 var par W. Le contrat EDF impose au maximum 0,4, il faudra donc compenser avec des condensateurs.", dessin: 'triangle' },
  { type: 'num', question: "La plaque de ce moteur indique P<sub>u</sub> = 15 kW. Calcule la puissance qu'il absorbe sur le réseau P<sub>a</sub>, en kW.", donnees: ['Puissance utile (plaque) : P<sub>u</sub> = 15 kW', 'Rendement : η = 0,85'], reponse: 17.65, unite: 'kW', indice: 'P<sub>a</sub> = P<sub>u</sub> / η', explication: 'P<sub>a</sub> = 15 / 0,85 ≈ <b>17,65 kW</b>', plus: "Pour un bilan électrique, on veut ce que le réseau fournit, donc la puissance absorbée. La plaque d'un moteur donne toujours la puissance mécanique utile : il faut diviser par le rendement." },
  { type: 'num', question: 'Calcule la puissance réactive Q absorbée par ce moteur, en kvar.', donnees: ['Puissance absorbée : P<sub>a</sub> = 17,65 kW', 'cos φ = 0,85'], reponse: 10.94, unite: 'kvar', indice: 'Q = P × tan φ, avec tan φ = tan(arccos(cos φ))', explication: 'tan φ = tan(arccos 0,85) ≈ 0,620 → Q = 17,65 × 0,620 ≈ <b>10,94 kvar</b>', plus: "Sur la calculatrice : arccos(0,85) donne l'angle φ (≈ 31,8°), puis on prend la tangente de cet angle. Ça marche en degrés comme en radians, tant que tu ne changes pas de mode entre les deux.", dessin: 'triangle' },
  { type: 'num', question: 'Calcule la puissance apparente totale S<sub>tot</sub> des deux récepteurs, en kVA.', donnees: ['Récepteur 1 : P₁ = 40 kW, Q₁ = 30 kvar (S₁ = 50 kVA)', 'Récepteur 2 (chauffage, résistif) : P₂ = 20 kW, Q₂ = 0 (S₂ = 20 kVA)'], reponse: 67.08, unite: 'kVA', indice: 'P<sub>tot</sub> = ΣP ; Q<sub>tot</sub> = ΣQ ; S<sub>tot</sub> = √(P<sub>tot</sub>² + Q<sub>tot</sub>²)', explication: 'P<sub>tot</sub> = 60 kW, Q<sub>tot</sub> = 30 kvar → S<sub>tot</sub> = √(3600 + 900) ≈ <b>67,1 kVA</b>', plus: "Le piège : faire S₁ + S₂ = 70 kVA. C'est faux, car les deux S n'ont pas la même direction dans le triangle des puissances (cos φ différents). C'est le théorème de Boucherot : on additionne les P entre elles et les Q entre elles, jamais les S.", dessin: 'boucherot' },
  { type: 'num', question: 'Calcule le courant de ligne I absorbé par ce récepteur triphasé.', donnees: ['Puissance active : P = 34 kW', 'Tension : U = 400 V', 'cos φ = 0,85'], reponse: 57.7, unite: 'A', indice: 'I = P / (√3 × U × cos φ)', explication: 'I = 34 000 / (1,732 × 400 × 0,85) ≈ <b>57,7 A</b>', plus: 'On part de P = √3 × U × I × cos φ et on isole I. Pense à convertir les kW en W.', dessin: 'triangle' },
  { type: 'num', question: "Calcule le courant total I<sub>total</sub> absorbé par l'installation.", donnees: ['Puissance apparente totale : S<sub>tot</sub> = 1220 kVA', 'Réseau triphasé : U = 400 V'], reponse: 1761, unite: 'A', indice: 'I = S / (√3 × U)', explication: 'I = 1 220 000 / (1,732 × 400) ≈ <b>1761 A</b>', plus: "Quand on a S, on l'utilise directement : pas besoin du cos φ. Si on met P à la place de S (comme dans ta copie « grue de port »), on oublie la part du courant due au réactif et on trouve un courant trop faible.", dessin: 'triangle' },
  { type: 'qcm', question: 'Pour faire le bilan de puissance de plusieurs récepteurs, que faut-il additionner ?', choix: ['Les P entre elles et les Q entre elles', 'Les S directement', 'Les cos φ', 'Les courants, dans tous les cas'], bonne: 0, indice: 'Théorème de Boucherot.', explication: 'On additionne <b>les P et les Q séparément</b>, puis S = √(P² + Q²).', plus: "Les puissances actives s'additionnent, les réactives aussi (en tenant compte du signe : un condensateur a un Q négatif). Les puissances apparentes, non.", dessin: 'boucherot' },
  { type: 'qcm', question: "Quelle est l'unité de la puissance réactive Q ?", choix: ['Le var (volt-ampère réactif)', 'Le watt (W)', 'Le volt-ampère (VA)', 'Le joule (J)'], bonne: 0, indice: 'P en W, S en VA, Q en …', explication: "Q s'exprime en <b>var</b> (ou kvar).", plus: 'On utilise trois unités différentes pour ne pas confondre les trois puissances, même si elles ont toutes la même dimension (tension × courant).' },
  { type: 'qcm', question: 'Le cos φ vaut 0,8. Combien vaut sin φ ?', choix: ['0,6', '0,2', '0,75', '1,25'], bonne: 0, indice: 'cos² φ + sin² φ = 1', explication: 'sin φ = √(1 − 0,8²) = √(1 − 0,64) = √0,36 = <b>0,6</b>', plus: "À retenir : cos φ = 0,8 donne sin φ = 0,6 et tan φ = 0,75. C'est un cas très fréquent dans les sujets (comme le départ 1 de la grue de port).", dessin: 'triangle' }
] }
);
/* ajouts : suite 5 */
SITE.ajouts.electrotechnique.chapitres.push(
{ id: 'c5',
calc: 'comp',
notions: [
  { id: 'contrat', titre: 'Contrat EDF et réactif à ne pas dépasser', resume: 'tan φ ≤ 0,4 ⇔ cos φ ≥ 0,928', source: 'Cours + TD Konecranes', explication: String.raw`<p>Le fournisseur facture l'énergie réactive si le facteur de puissance est trop bas. Sauf indication contraire, la limite est <b>tan φ ≤ 0,4</b> (soit cos φ ≥ 0,928). On calcule le réactif maximal autorisé Q<sub>np</sub>, puis ce que les condensateurs doivent fournir.</p>
<p><b>Triangle à l'échelle</b> : P à l'horizontale, Q à la verticale au bout de P. Longueur = valeur / échelle (ex. 25 kW par cm → P = 521,6 kW → 20,9 cm).</p>`, formules: [{ tex: String.raw`\cos\varphi \ge 0{,}928 \iff \tan\varphi \le 0{,}4`, legende: 'Limite habituelle du contrat' }, { tex: String.raw`Q_{np} = P \times \tan\varphi_{\max}`, legende: 'Réactif à ne pas dépasser', variantes: [String.raw`\tan\varphi_{\max} = \dfrac{Q_{np}}{P}`, String.raw`P = \dfrac{Q_{np}}{\tan\varphi_{\max}}`] }, { tex: 'Q_c = Q_{tot} - Q_{np}', legende: 'Puissance des condensateurs', variantes: ['Q_{np} = Q_{tot} - Q_c', 'Q_{tot} = Q_c + Q_{np}'] }], pieges: ["Prends le tan φ<sub>max</sub> donné par l'énoncé (0,4 en général). Avec 0,395 on trouve un autre Q<sub>c</sub> : garde la même valeur dans toutes les questions."] },
  { id: 'equipement', titre: 'Choix de la batterie de condensateurs', resume: 'Fixe ou automatique, Classic, Comfort ou Harmony', source: 'Doc ressources Varset', explication: String.raw`<p>S<sub>n</sub> = puissance du transformateur HT/BT. G<sub>h</sub> = puissance des récepteurs qui créent des harmoniques (variateurs…).</p>
<table><tr><th>Varset Comfort (kvar)</th><th>Gradins</th><th>Réf.</th></tr>
<tr><td>90</td><td>6 × 15, coffret C2</td><td>65508</td></tr><tr><td>105</td><td>7 × 15, armoire A2</td><td>65510</td></tr><tr><td>120</td><td>8 × 15, armoire A2</td><td>65512</td></tr><tr><td>150</td><td>10 × 15, armoire A2</td><td>65514</td></tr></table>
<p>On choisit la batterie dont la puissance est <b>juste au-dessus</b> de Q<sub>c</sub>.</p>`, formules: [{ tex: String.raw`\dfrac{Q_c}{S_n} \le 15\,\% \Rightarrow \text{fixe}`, legende: 'Au-delà de 15 % : batterie automatique' }, { tex: String.raw`\dfrac{G_h}{S_n} < 15\,\% \Rightarrow \text{Classic}`, legende: '15 à 25 % : Comfort · 25 à 50 % : Harmony' }] },
  { id: 'td', titre: '✏️ TD corrigés', resume: 'Portique Konecranes et grue de port', source: 'Exercices et TD du cours', exercices: [{ titre: 'Portique Konecranes (Sn = 630 kVA, Gh = 130 kVA)', enonce: '', etapes: [{ q: 'tan φ du portique ?', r: 'tan φ = 310 893 / 521 553 = <span class="res">0,596</span>' }, { q: 'Q<sub>np</sub> à ne pas dépasser ?', r: 'Q<sub>np</sub> = 521 553 × 0,4 = <span class="res">208 621 var</span>' }, { q: 'Puissance des condensateurs Q<sub>c</sub> ?', r: 'Q<sub>c</sub> = 310 893 − 208 621 = <span class="res">102 272 var</span> (le sujet prend ensuite 105 kvar)' }, { q: 'Courant après compensation ?', r: 'S après = √(521 553² + 208 621²) ≈ 561 730 VA → I = 561 730 / (√3 × 400) ≈ <span class="res">811 A</span>' }, { q: "Triangle à l'échelle : quelles longueurs ?", r: 'Échelle 25 kW/cm : P = 20,9 cm ; Q<sub>tot</sub> = 12,4 cm ; Q<sub>np</sub> = 8,3 cm ; Q<sub>c</sub> = 4,1 cm' }, { q: 'Compensation fixe ou automatique ?', r: 'Q<sub>c</sub>/S<sub>n</sub> = 105/630 = 16,7 % &gt; 15 % → <span class="res">automatique</span>' }, { q: 'Type Classic, Comfort ou Harmony ?', r: 'G<sub>h</sub>/S<sub>n</sub> = 130/630 = 20,6 % → <span class="res">Comfort</span>' }, { q: 'Référence de la batterie ?', r: 'Varset Comfort 105 kvar → <span class="res">réf. 65510</span>' }], dessin: 'compens' }, { titre: 'Grue de port — méthode directe', enonce: '', etapes: [{ q: 'Calculer tan φ₁ (avant) et tan φ₂ (visé).', r: 'P = 1 387 102 W, tan φ₁ = 636 168 / 1 387 102 = 0,4586, tan φ₂ = 0,3952' }, { q: 'Q<sub>c</sub> par la méthode directe ?', r: 'Q<sub>c</sub> = 1 387 102 × (0,4586 − 0,3952) ≈ <span class="res">88 kvar</span> (la méthode indirecte donne 87 951 var : les deux concordent)' }], dessin: 'triangle' }] }
],
formules: { "avant-apres": [{ tex: String.raw`Q_1 = P \times \tan\varphi_1`, legende: 'Réactif avant compensation', variantes: [String.raw`\tan\varphi_1 = \dfrac{Q_1}{P}`] }, { tex: String.raw`Q_2 = P \times \tan\varphi_2`, legende: 'Réactif après compensation', variantes: [String.raw`\tan\varphi_2 = \dfrac{Q_2}{P}`] }, { tex: 'Q_c = Q_1 - Q_2', legende: 'Ce que fournissent les condensateurs', variantes: ['Q_2 = Q_1 - Q_c', 'Q_1 = Q_c + Q_2'] }, { tex: String.raw`S_1 = \sqrt{P^2 + Q_1^2}`, legende: 'Apparente avant' }, { tex: String.raw`S_2 = \sqrt{P^2 + Q_2^2}`, legende: 'Apparente après' }] },
variantes: { qc: { "0": [String.raw`\tan\varphi_2 = \tan\varphi_1 - \dfrac{Q_c}{P}`, String.raw`P = \dfrac{Q_c}{\tan\varphi_1 - \tan\varphi_2}`] }, condensateurs: { "0": [String.raw`f = \dfrac{\omega}{2 \times \pi}`], "1": [String.raw`C = \dfrac{Q_c}{U^2 \times \omega}`], "2": [String.raw`C = \dfrac{Q_c}{3 \times U^2 \times \omega}`, String.raw`U = \sqrt{\dfrac{Q_c}{3 \times \omega \times C}}`], "3": [String.raw`C = \dfrac{Q_c}{U^2 \times \omega}`] }, "courant-batterie": { "0": [String.raw`Q_c = \sqrt{3} \times U \times I_c`], "1": [String.raw`Q_c = U \times I_c`] } },
schemas: { qc: ['compens'], "avant-apres": ['compens'], condensateurs: ['couplageC'], equipement: ['choix'] },
pieges: { qc: ['La puissance active P ne change pas avec la compensation : seul le réactif pris au réseau diminue.'] },
quiz: [
  { type: 'num', question: 'Le contrat EDF impose tan φ ≤ 0,4. Calcule la puissance réactive maximale Q<sub>np</sub> que le portique peut consommer sans payer de pénalités, en var.', donnees: ['P<sub>totale</sub> = 521 553 W', 'tan φ maximal autorisé : 0,4'], reponse: 208621, unite: 'var', indice: 'Q<sub>np</sub> = P × tan φ<sub>max</sub>', explication: 'Q<sub>np</sub> = 521 553 × 0,4 ≈ <b>208 621 var</b>', plus: "Le fournisseur facture le réactif s'il dépasse une certaine proportion de l'actif, car ce réactif fait circuler du courant inutile dans ses lignes. Q<sub>np</sub> est donc le plafond de réactif autorisé pour la puissance active consommée.", dessin: 'compens' },
  { type: 'num', question: 'Déduis-en la puissance des condensateurs Q<sub>c</sub> à installer, en kvar (méthode indirecte).', donnees: ['Q<sub>totale</sub> consommée = 310 893 var', 'Q<sub>np</sub> (à ne pas dépasser) = 208 621 var'], reponse: 102.27, unite: 'kvar', indice: 'Q<sub>c</sub> = Q<sub>totale</sub> − Q<sub>np</sub>', explication: 'Q<sub>c</sub> = 310 893 − 208 621 = 102 272 var ≈ <b>102,3 kvar</b>', plus: "Les condensateurs produisent du réactif sur place, ce qui évite de le prendre sur le réseau. Il faut en produire juste assez pour redescendre du Q consommé jusqu'au plafond Q<sub>np</sub>.", dessin: 'compens' },
  { type: 'num', question: 'Calcule le courant total absorbé après compensation.', donnees: ['P = 521 553 W (elle ne change pas)', 'Q après compensation = 208 621 var', 'U = 400 V, triphasé'], reponse: 811, unite: 'A', indice: '1) S = √(P² + Q²)   2) I = S / (√3 × U)', explication: 'S = √(521 553² + 208 621²) ≈ 561 730 VA → I = 561 730 / (1,732 × 400) ≈ <b>811 A</b>', plus: "Avant compensation, S valait 607 183 VA, soit environ 876 A. On gagne environ 65 A sans rien changer à la puissance utile. Moins de courant, c'est moins de pertes dans les câbles et un transformateur moins chargé.", dessin: 'compens' },
  { type: 'num', question: 'Calcule la puissance des condensateurs Q<sub>c</sub> nécessaire, en kvar (méthode directe).', donnees: ['P = 100 kW', 'cos φ actuel : cos φ₁ = 0,75', 'cos φ visé : cos φ₂ = 0,93'], reponse: 48.67, unite: 'kvar', indice: 'Q<sub>c</sub> = P × (tan φ₁ − tan φ₂), avec tan φ = tan(arccos(cos φ))', explication: 'tan φ₁ = tan(arccos 0,75) ≈ 0,882 ; tan φ₂ = tan(arccos 0,93) ≈ 0,395 → Q<sub>c</sub> = 100 × (0,882 − 0,395) ≈ <b>48,7 kvar</b>', plus: "P × tan φ₁ est le réactif consommé maintenant, P × tan φ₂ celui qu'on veut garder. La différence est ce que doivent fournir les condensateurs. C'est la méthode indirecte, écrite en une seule ligne.", dessin: 'compens' },
  { type: 'num', question: "Calcule la capacité C d'un condensateur de la batterie, couplée en triangle, en µF.", donnees: ['Q<sub>c</sub> = 50 kvar', 'U = 400 V entre phases', 'f = 50 Hz → ω = 2π × 50 ≈ 314,16 rad/s', 'Couplage : triangle'], reponse: 331.6, unite: 'µF', indice: 'Triangle : Q<sub>c</sub> = 3 × U² × ω × C  →  C = Q<sub>c</sub> / (3 × U² × ω)', explication: 'C = 50 000 / (3 × 400² × 314,16) ≈ 0,0003316 F ≈ <b>331,6 µF</b>', plus: 'Un condensateur sous une tension U produit U² × ω × C de réactif. En triangle, chacun des 3 condensateurs est entre deux phases, donc sous 400 V. Pour passer des farads aux µF, on multiplie par 1 000 000.', dessin: 'couplageC' },
  { type: 'num', question: 'Même puissance, mais les condensateurs sont couplés en étoile. Calcule C, en µF.', donnees: ['Q<sub>c</sub> = 50 kvar', 'U = 400 V', 'ω ≈ 314,16 rad/s', 'Couplage : étoile'], reponse: 994.7, unite: 'µF', indice: 'Étoile : Q<sub>c</sub> = U² × ω × C  →  C = Q<sub>c</sub> / (U² × ω)', explication: 'C = 50 000 / (400² × 314,16) ≈ <b>994,7 µF</b>', plus: "En étoile, chaque condensateur n'est soumis qu'à U / √3 = 230 V. Le réactif dépend du carré de la tension, donc chaque condensateur produit 3 fois moins : il faut 3 fois plus de capacité. C'est pour ça qu'on couple presque toujours les batteries en triangle.", dessin: 'couplageC' },
  { type: 'num', question: 'Calcule le courant absorbé par la batterie de condensateurs.', donnees: ['Q<sub>c</sub> = 105 kvar', 'U = 400 V, batterie triphasée'], reponse: 151.6, unite: 'A', indice: 'I<sub>c</sub> = Q<sub>c</sub> / (√3 × U)', explication: 'I<sub>c</sub> = 105 000 / (1,732 × 400) ≈ <b>151,6 A</b>', plus: 'Une batterie de condensateurs ne consomme presque que du réactif (P ≈ 0), donc S = Q<sub>c</sub>. Ce courant sert à choisir son disjoncteur et ses câbles (ici un NS250N dans le catalogue).' },
  { type: 'num', question: 'Calcule le rapport Q<sub>c</sub> / S<sub>n</sub>, en %. Il sert à choisir entre une compensation fixe et automatique.', donnees: ['Puissance de la batterie : Q<sub>c</sub> = 105 kvar', 'Puissance du transformateur : S<sub>n</sub> = 630 kVA'], reponse: 16.67, unite: '%', indice: 'Q<sub>c</sub> / S<sub>n</sub> × 100', explication: '105 / 630 × 100 ≈ <b>16,7 %</b>', plus: "On compare la batterie au transformateur. Si elle est petite (≤ 15 %), une batterie fixe toujours en service ne risque pas de surcompenser l'installation. Au-delà, on prend une batterie automatique, qui enclenche ses gradins selon le besoin.", dessin: 'choix' },
  { type: 'qcm', question: 'Avec Q<sub>c</sub> / S<sub>n</sub> = 16,7 %, quel genre de compensation faut-il choisir ?', choix: ['Automatique', 'Fixe'], bonne: 0, indice: 'Seuil : 15 %.', explication: '16,7 % > 15 % → <b>automatique</b>.', plus: 'Une batterie automatique est découpée en gradins (ici 7 × 15 kvar). Un régulateur les enclenche un par un selon le cos φ mesuré. Quand le portique tourne peu, seuls quelques gradins sont en service, pour ne pas surcompenser.', dessin: 'choix' },
  { type: 'qcm', question: 'Quel type de batterie faut-il choisir, selon la pollution harmonique ?', donnees: ['Puissance des récepteurs qui créent des harmoniques (variateurs) : G<sub>h</sub> = 130 kVA', 'Transformateur : S<sub>n</sub> = 630 kVA'], choix: ['Comfort', 'Classic', 'Harmony'], bonne: 0, indice: 'G<sub>h</sub> / S<sub>n</sub> : < 15 % Classic · 15 à 25 % Comfort · 25 à 50 % Harmony', explication: 'G<sub>h</sub> / S<sub>n</sub> = 130 / 630 ≈ 20,6 %, entre 15 et 25 % → <b>Comfort</b>.', plus: 'Les variateurs de vitesse déforment le courant (harmoniques). Les condensateurs y sont sensibles : ils peuvent chauffer ou entrer en résonance. Plus la pollution est forte, plus la batterie doit être renforcée : Classic, puis Comfort, puis Harmony (avec des selfs anti-harmoniques).', dessin: 'choix' },
  { type: 'qcm', question: 'G<sub>h</sub> / S<sub>n</sub> = 32 %. Quel type de batterie faut-il choisir ?', choix: ['Harmony', 'Comfort', 'Classic'], bonne: 0, indice: '< 15 % Classic · 15 à 25 % Comfort · 25 à 50 % Harmony', explication: '32 % est entre 25 et 50 % → <b>Harmony</b>.', plus: 'Au-delà de 25 %, les harmoniques sont trop fortes pour des condensateurs seulement renforcés : il faut des selfs en série qui empêchent la résonance.', dessin: 'choix' },
  { type: 'qcm', question: 'Q<sub>c</sub> / S<sub>n</sub> = 10 %. Quel genre de compensation faut-il choisir ?', choix: ['Fixe', 'Automatique'], bonne: 0, indice: 'Seuil : 15 %.', explication: '10 % ≤ 15 % → <b>fixe</b>.', plus: "La batterie est petite par rapport à l'installation : même toujours en service, elle ne risque pas de surcompenser. Une batterie fixe est plus simple et moins chère.", dessin: 'choix' },
  { type: 'qcm', question: 'Dans la documentation Varset Comfort, quelle est la référence de la batterie de 105 kvar ?', choix: ['65510', '65508', '65512', '65506'], bonne: 0, indice: 'Cherche la ligne 105 kvar dans le tableau Varset Comfort.', explication: '105 kvar → 7 × 15 kvar, armoire A2, disjoncteur NS250N → <b>réf. 65510</b>.', plus: "Pour lire un catalogue : on choisit d'abord la bonne gamme (ici Comfort, grâce à G<sub>h</sub> / S<sub>n</sub>), puis la ligne dont la puissance est égale ou juste supérieure à Q<sub>c</sub>." },
  { type: 'qcm', question: "Qu'est-ce que la compensation fait diminuer ?", choix: ['Q, S et le courant I (P ne change pas)', 'La puissance active P', 'P et Q', "Seulement le cos φ, rien d'autre"], bonne: 0, indice: 'Les condensateurs ne fournissent que du réactif.', explication: 'Elle diminue <b>Q, S et I</b>. P reste la même.', plus: 'Les machines ont toujours besoin de la même puissance active pour travailler. On réduit seulement le réactif pris au réseau, donc la puissance apparente et le courant. Résultat : moins de pertes et pas de pénalités.', dessin: 'compens' },
  { type: 'qcm', question: 'Le contrat impose cos φ ≥ 0,928. À quelle valeur de tan φ cela correspond-il ?', choix: ['tan φ ≤ 0,4', 'tan φ ≥ 0,4', 'tan φ ≤ 0,928', 'tan φ = 1'], bonne: 0, indice: 'Calcule tan(arccos 0,928).', explication: 'tan(arccos 0,928) ≈ 0,40 → <b>tan φ ≤ 0,4</b>.', plus: "Quand cos φ augmente (vers 1), tan φ diminue (vers 0). Donc « cos φ au moins 0,928 » équivaut à « tan φ au plus 0,4 ». Les sujets donnent souvent tan φ, car c'est plus pratique : Q<sub>np</sub> = P × 0,4.", dessin: 'triangle' },
  { type: 'qcm', question: 'Quelle est la formule de la méthode directe pour calculer Q<sub>c</sub> ?', choix: ['Q<sub>c</sub> = P × (tan φ₁ − tan φ₂)', 'Q<sub>c</sub> = Q<sub>tot</sub> − Q<sub>np</sub>', 'Q<sub>c</sub> = S × cos φ', 'Q<sub>c</sub> = U × I'], bonne: 0, indice: '« Directe » = une seule formule, à partir de P et des deux tan φ.', explication: 'Méthode directe : <b>Q<sub>c</sub> = P × (tan φ₁ − tan φ₂)</b>.', plus: 'Q<sub>tot</sub> − Q<sub>np</sub> est la méthode indirecte. Les deux donnent le même résultat, ce qui permet de vérifier son calcul (comme dans le sujet grue de port).', dessin: 'compens' },
  { type: 'qcm', question: 'Sur le triangle des puissances, où trace-t-on Q<sub>c</sub> ?', choix: ['À la verticale, entre Q<sub>np</sub> et Q<sub>tot</sub>', "À l'horizontale", "En partant de l'origine", 'On ne la trace pas'], bonne: 0, indice: "P à l'horizontale, les Q à la verticale au bout de P.", explication: 'Q<sub>c</sub> est le <b>segment vertical entre Q<sub>np</sub> et Q<sub>tot</sub></b>.', plus: "On trace P depuis la croix, puis Q<sub>tot</sub> à la verticale au bout de P. Q<sub>np</sub> est plus court, sur la même verticale. L'écart entre les deux est Q<sub>c</sub>. S avant relie l'origine au sommet de Q<sub>tot</sub>, S après au sommet de Q<sub>np</sub>.", dessin: 'compens' }
] }
);
/* ajouts : suite 6 */
SITE.ajouts.electrotechnique.chapitres.push(
{ id: 'c6',
notions: [
  { id: 'pieges', titre: 'Les 10 pièges qui coûtent des points', resume: 'À relire juste avant un devoir', source: 'Tiré des TD corrigés', explication: String.raw`<ol>
<li>Paires de pôles (p) ≠ nombre total de pôles (N<sub>p</sub>).</li>
<li>Plaque moteur = P<sub>u</sub>. Pour le bilan électrique : P<sub>a</sub> = P<sub>u</sub> / η.</li>
<li>Ne jamais additionner les S : on additionne les P et les Q.</li>
<li>I = <b>S</b> / (√3 × U), ou bien P / (√3 × U × cos φ).</li>
<li>ΔU<sub>AC</sub> = ΔU<sub>AB</sub> + ΔU<sub>BC</sub> : ne pas oublier ΔU<sub>AB</sub>.</li>
<li>Limite de chute : éclairage ≠ moteur, réseau public ≠ poste HTA/BT.</li>
<li>L en km dans les formules avec Ω/km et dans ΔU = K<sub>u</sub> × I<sub>B</sub> × L.</li>
<li>ΔU % : 400 V en tri, 230 V en mono phase-neutre.</li>
<li>Impédances : on additionne les R et les X séparément, jamais les Z.</li>
<li>Compensation : tan φ<sub>max</sub> donné par l'énoncé (0,4 en général). P ne change pas.</li>
</ol>` },
  { id: 'valeurs', titre: 'Valeurs à connaître', resume: '√3, ω, cos φ usuels', source: 'Cours', explication: '<table><tr><th>Grandeur</th><th>Valeur</th></tr><tr><td>√3</td><td>1,732</td></tr><tr><td>ω à 50 Hz</td><td>314,16 rad/s</td></tr><tr><td>cos φ = 0,8</td><td>sin φ = 0,6 · tan φ = 0,75</td></tr><tr><td>cos φ = 0,85</td><td>sin φ ≈ 0,527 · tan φ ≈ 0,620</td></tr><tr><td>cos φ = 0,928</td><td>tan φ ≈ 0,4</td></tr><tr><td>cos φ = 1</td><td>Q = 0</td></tr></table>' }
] }
);
/* ajouts : suite 7 */
SITE.ajouts.electrotechnique.chapitres.push(
{ id: 'c7',
titre: 'Numération et codes',
calc: 'num',
notions: [
  { id: 'binaire', titre: 'Binaire naturel (base 2)', resume: 'Poids, conversions décimal ↔ binaire', source: 'Cours numération', explication: String.raw`<p>Deux symboles : 0 et 1. Chaque rang a un poids : 1, 2, 4, 8, 16… (on double à chaque fois).</p><table><tr><th>Rang</th><td>7</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td><td>0</td></tr><tr><th>Poids</th><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr></table>
<p><b>Binaire → décimal</b> : on additionne les poids des bits à 1. 10111₂ = 16 + 4 + 2 + 1 = <b>23</b>.</p>
<p><b>Décimal → binaire</b> : on prend le poids juste inférieur au nombre (ce bit vaut 1) et on soustrait. On recommence avec le reste : 1 si la soustraction est possible, 0 sinon. 326 = 256 + 64 + 4 + 2 → <b>1 0100 0110₂</b>.</p>
<p>LSB = bit de poids faible (rang 0) · MSB = bit de poids fort. On note la base en indice : 110₁₀ ≠ 110₂.</p>`, formules: [{ tex: String.raw`\text{poids} = 2^{\,\text{rang}}`, legende: 'En base b, le poids vaut b<sup>rang</sup>' }] },
  { id: 'hexa', titre: 'Hexadécimal (base 16)', resume: 'Paquets de 4 bits', source: 'Cours numération', explication: String.raw`<p>16 symboles : 0 à 9 puis A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Un chiffre hexa correspond toujours à <b>4 bits</b>.</p>
<p><b>Décimal → hexa</b> : on passe en binaire, on fait des paquets de 4 bits en partant de la droite, puis on remplace chaque paquet par son symbole. 61 = 0011 1101 → <b>3D₁₆</b>.</p>
<p><b>Hexa → décimal</b> : chaque symbole → 4 bits, puis binaire → décimal. 112₁₆ = 0001 0001 0010 = 256 + 16 + 2 = <b>274</b>.</p>` },
  { id: 'gray', titre: 'Code Gray (binaire réfléchi)', resume: 'Un seul bit change à la fois', source: 'Cours numération', explication: "<p>Deux valeurs successives ne diffèrent que d'<b>un seul bit</b>. On l'utilise pour les disques des codeurs absolus : pas de lecture fausse au passage d'une valeur à l'autre.</p><table><tr><th>Déc.</th><th>Binaire</th><th>Gray</th><th>Déc.</th><th>Binaire</th><th>Gray</th></tr><tr><td>0</td><td>0000</td><td>0000</td><td>8</td><td>1000</td><td>1100</td></tr><tr><td>1</td><td>0001</td><td>0001</td><td>9</td><td>1001</td><td>1101</td></tr><tr><td>2</td><td>0010</td><td>0011</td><td>10</td><td>1010</td><td>1111</td></tr><tr><td>3</td><td>0011</td><td>0010</td><td>11</td><td>1011</td><td>1110</td></tr><tr><td>4</td><td>0100</td><td>0110</td><td>12</td><td>1100</td><td>1010</td></tr><tr><td>5</td><td>0101</td><td>0111</td><td>13</td><td>1101</td><td>1011</td></tr><tr><td>6</td><td>0110</td><td>0101</td><td>14</td><td>1110</td><td>1001</td></tr><tr><td>7</td><td>0111</td><td>0100</td><td>15</td><td>1111</td><td>1000</td></tr></table>" },
  { id: 'dcb', titre: 'DCB (décimal codé binaire)', resume: 'Chaque chiffre sur 4 bits', source: 'Cours numération', explication: '<p>Chaque chiffre décimal est codé séparément sur 4 bits (utilisé pour les afficheurs 7 segments).</p><p>953 → 1001 0101 0011. 0110 0101 1000<sub>DCB</sub> → 658.</p>', pieges: ["Le DCB n'est pas le binaire naturel : 12 en DCB = 0001 0010, mais 12 en binaire = 1100."] }
],
aRetenir: ['Binaire : poids 1, 2, 4, 8, 16, 32, 64, 128, 256…', 'Binaire → décimal : on additionne les poids des bits à 1.', 'Hexa : A = 10 … F = 15, un chiffre hexa = 4 bits.', 'Gray : un seul bit change entre deux valeurs successives.', 'DCB : chaque chiffre décimal sur 4 bits.'],
quiz: [
  { type: 'num', question: 'Convertis ce nombre binaire en décimal.', donnees: ['10111₂'], reponse: 23, tol: 0, indice: 'Additionne les poids (16, 8, 4, 2, 1) des bits qui valent 1.', explication: '1×16 + 0×8 + 1×4 + 1×2 + 1×1 = <b>23</b>', plus: 'En base 2, chaque position vaut le double de celle de droite. On ne garde que les positions où il y a un 1.' },
  { type: 'texte', question: 'Convertis ce nombre décimal en binaire.', donnees: ['326₁₀'], reponses: ['101000110'], indice: 'Soustrais les poids du plus grand au plus petit : 256, 128, 64, 32, 16, 8, 4, 2, 1.', explication: '326 − 256 = 70 ; 70 − 64 = 6 ; 6 − 4 = 2 ; 2 − 2 = 0 → <b>1 0100 0110</b>', plus: "On met 1 quand on peut soustraire le poids, 0 sinon. Tu peux écrire les zéros de gauche ou pas : l'appli accepte les deux." },
  { type: 'texte', question: 'Convertis ce nombre décimal en hexadécimal.', donnees: ['61₁₀'], reponses: ['3D'], indice: 'Passe en binaire, fais des paquets de 4 bits depuis la droite, puis convertis chaque paquet.', explication: '61 = 0011 1101 → 0011 = 3, 1101 = 13 = D → <b>3D</b>', plus: "Un chiffre hexadécimal correspond toujours exactement à 4 bits. C'est pour ça qu'on utilise l'hexa pour écrire du binaire en plus court." },
  { type: 'num', question: 'Convertis ce nombre hexadécimal en décimal.', donnees: ['112₁₆'], reponse: 274, tol: 0, indice: '1 × 256 + 1 × 16 + 2 × 1 (ou passe par le binaire, 4 bits par symbole).', explication: '0001 0001 0010 = 256 + 16 + 2 = <b>274</b>', plus: 'En base 16, les poids sont 1, 16, 256, 4096… Donc 112₁₆ = 1×256 + 1×16 + 2×1 = 274.' },
  { type: 'texte', question: 'Code ce nombre en DCB (décimal codé binaire).', donnees: ['953₁₀'], reponses: ['100101010011'], indice: 'Chaque chiffre décimal est codé à part, sur 4 bits.', explication: '9 → 1001, 5 → 0101, 3 → 0011 → <b>1001 0101 0011</b>', plus: "Le DCB ne convertit pas le nombre entier : il code chaque chiffre séparément. C'est pratique pour les afficheurs 7 segments (un afficheur par chiffre)." },
  { type: 'num', question: 'Décode ce nombre DCB en décimal.', donnees: ['0110 0101 1000<sub>DCB</sub>'], reponse: 658, tol: 0, indice: 'Chaque paquet de 4 bits = un chiffre décimal.', explication: '0110 = 6, 0101 = 5, 1000 = 8 → <b>658</b>', plus: "Attention : ce n'est pas du binaire naturel. En binaire naturel, 0110 0101 1000 vaudrait 1624." },
  { type: 'num', question: 'Quel est le poids du bit de rang 10 ?', reponse: 1024, tol: 0, indice: 'poids = 2<sup>rang</sup>', explication: '2¹⁰ = <b>1024</b>', plus: 'Le rang commence à 0 tout à droite (LSB). Rang 0 → 1, rang 1 → 2, rang 2 → 4… rang 10 → 1024.' },
  { type: 'texte', question: 'Convertis ce nombre décimal en hexadécimal.', donnees: ['252₁₀'], reponses: ['FC'], indice: '252 = 128 + 64 + 32 + 16 + 8 + 4', explication: '252 = 1111 1100 → F et C → <b>FC</b>', plus: '1111 = 15 = F, et 1100 = 12 = C.' },
  { type: 'num', question: 'Convertis ce nombre binaire en décimal.', donnees: ['1 0000 0100₂'], reponse: 260, tol: 0, indice: 'Les bits à 1 sont aux rangs 8 et 2.', explication: '2⁸ + 2² = 256 + 4 = <b>260</b>', plus: 'Repère le rang de chaque 1 en comptant depuis la droite, à partir de 0.' },
  { type: 'texte', question: 'Convertis ce nombre hexadécimal en binaire.', donnees: ['A3₁₆'], reponses: ['10100011'], indice: 'A = 10, puis chaque symbole sur 4 bits.', explication: 'A = 1010, 3 = 0011 → <b>1010 0011</b>', plus: 'On remplace chaque symbole par ses 4 bits, sans calcul.' },
  { type: 'texte', question: 'Écris le nombre 5 en code Gray, sur 4 bits.', reponses: ['0111'], indice: 'Utilise le tableau du code Gray de ta fiche.', explication: '5 = 0101 en binaire → <b>0111</b> en Gray', plus: "Dans le tableau, on passe de 4 (0110) à 5 (0111) en changeant un seul bit : c'est la propriété du code Gray." },
  { type: 'qcm', question: 'Quelle est la particularité du code Gray ?', choix: ["Deux valeurs successives ne diffèrent que d'un seul bit", 'Il utilise 16 symboles', 'Chaque chiffre décimal est codé sur 4 bits', "C'est le binaire inversé"], bonne: 0, indice: 'Pense aux codeurs absolus.', explication: "<b>Deux valeurs successives ne diffèrent que d'un seul bit.</b>", plus: "Sur un disque de codeur, si plusieurs bits changeaient en même temps, un capteur pourrait lire un état intermédiaire faux. Avec un seul bit qui change, l'erreur est au maximum d'un cran." },
  { type: 'qcm', question: 'Que signifie LSB ?', choix: ['Bit de poids faible (rang 0, tout à droite)', 'Bit de poids fort', 'Bit de signe', 'Dernier octet'], bonne: 0, indice: 'L comme « Least » (le moins).', explication: 'LSB = <b>Least Significant Bit</b> : le bit de poids faible.', plus: 'MSB = Most Significant Bit, le bit de poids fort, tout à gauche.' }
],
nouveau: true }
);
/* ajouts : cartes redessinées (remplacent les photos de la fiche) — dessinées par RZV (index.html) */
(function(V){
  if (!V || !SITE.ajouts.electrotechnique) return;
  var c = V.C, T = V.T, B = V.B, A = V.A, N = V.N, D = SITE.ajouts.electrotechnique.dessins, h = [], i;
  function S(t, s, col){ return [t, s || 10.5, 400, col || c.gris]; }
  function F(t, s, col, w){ return [t, s || 12.5, w || 700, col || c.noir]; }
  /* c1 Moteur asynchrone */
  h = [T(8, 14, '① La vitesse', { w: 700, c: c.bleu, a: 'start' }),
    B(6, 22, 104, 46, c.bleu, ['n_{s} = 60 f / p', '~synchro (tr/min)']), B(118, 22, 104, 46, c.bleu, [F('g = (n_{s} − n) / n_{s}', 12), '~glissement']), B(230, 22, 104, 46, c.bleu, ['Ω = 2π n / 60', '~vitesse (rad/s)']),
    A(110, 45, 118, 45, c.bleu, { w: 1.6 }), A(222, 45, 230, 45, c.bleu, { w: 1.6 }),
    T(8, 92, '② Les puissances : de la prise à l\'arbre', { w: 700, c: c.vert, a: 'start' }),
    B(6, 100, 206, 40, c.vert, ['P_{a} = √3 × U × I × cos φ', '~absorbée au réseau (W)']), B(6, 172, 206, 36, c.turq, ['P_{tr}', '~transmise au rotor']),
    B(6, 240, 206, 36, c.turq, [F('P_{méc} = (1 − g) × P_{tr}', 12), '~développée par le rotor']), B(6, 308, 206, 40, c.vert, ['P_{u} = C × Ω', '~utile, sur l\'arbre'])];
  [[140, '− P_{js} − P_{fer}', 'stator : Joule + fer'], [208, '− P_{jr} = g × P_{tr}', 'Joule rotor'], [276, '− P_{méca}', 'frottements, ventil.']].forEach(function(l){
    var m = l[0] + 16;
    h.push(A(109, l[0], 109, l[0] + 32, c.gris, { w: 2.2 }), A(109, m, 218, m, c.rouge, { w: 1.4, d: 1 }), B(220, m - 15, 114, 30, c.rouge, [F(l[1], 11.5, c.rouge), S(l[2], 9.5, '#b03a2e')], { op: .08, rx: 8, sw: 1.2 }));
  });
  h.push(T(8, 368, '③ Le résultat', { w: 700, c: c.orange, a: 'start' }), B(6, 376, 160, 40, c.orange, [F('η = P_{u} / P_{a}', 14), '~rendement (< 1)']), B(174, 376, 160, 40, c.orange, [F('C = P_{u} / Ω', 14), '~couple (N·m)']),
    B(6, 426, 328, 38, c.violet, [F('Couplage : réseau 400 V', 11.5, c.violet), S('moteur 230/400 V → étoile Y  ·  moteur 400/690 V → triangle Δ', 10, '#5b2c6f')], { op: .07 }));
  D.carte1 = V.fig(470, h, 'Suis les flèches : la puissance part du réseau (<b style="color:#27ae60">P<sub>a</sub></b>), perd un peu à chaque étage (<b style="color:#e74c3c">pertes en rouge</b>) et arrive sur l\'arbre (<b style="color:#27ae60">P<sub>u</sub></b>). Le glissement <b style="color:#2980b9">g</b> sert aussi pour les pertes Joule rotor.');
  /* c2 Chutes de tension */
  h = ['<circle cx="26" cy="34" r="15" fill="' + c.bleu + '" fill-opacity=".12" stroke="' + c.bleu + '" stroke-width="1.6"/>', T(26, 39, '~', { s: 16, w: 700, c: c.bleu }), V.Ln(41, 34, 290, 34, c.noir, 4),
    B(290, 20, 44, 28, c.orange, [F('charge', 10, c.orange)], { rx: 6, op: .14 }), T(165, 24, 'câble : longueur L, section S, matière ρ', { s: 10.5, w: 600 }),
    T(26, 64, 'U_{départ}', { s: 11, w: 700, c: c.bleu }), T(312, 64, 'U_{arrivée}', { s: 11, w: 700, c: c.orange }), A(165, 54, 165, 76, c.rouge, { w: 1.4 }), T(165, 90, 'ΔU = U_{départ} − U_{arrivée}', { s: 12.5, w: 700, c: c.rouge }),
    N(16, 120, 1, c.bleu), B(30, 102, 304, 38, c.bleu, ['R = ρ × L / S', '~cuivre ρ ≈ 0,0175  ·  alu ρ ≈ 0,028  (Ω·mm²/m)']), A(110, 140, 90, 156), A(254, 140, 254, 156),
    N(16, 182, 2, c.vert), B(30, 158, 148, 52, c.vert, [F('Monophasé', 11, c.vert), F('ΔU = 2ρ L I cos φ / S', 11.5), S('×2 = aller + retour', 9.5)]), B(186, 158, 148, 52, c.vert, [F('Triphasé', 11, c.vert), F('ΔU = √3 ρ L I cos φ / S', 11.5), S('L = longueur simple', 9.5)]),
    A(104, 210, 150, 226), A(260, 210, 214, 226), N(16, 246, 3, c.violet), B(30, 228, 304, 36, c.violet, ['ΔU (%) = ΔU / U × 100']), A(182, 264, 182, 278),
    N(16, 300, 4, c.orange), B(30, 280, 304, 40, c.orange, ['ΔU (%) ≤ limite ?', '~souvent 3 % éclairage  ·  5 % autres usages']), A(100, 320, 92, 336, c.vert), A(264, 320, 272, 336, c.rouge),
    B(30, 338, 136, 40, c.vert, [F('Oui ✓', 13, c.vert), '~c\'est conforme']), B(174, 338, 160, 52, c.rouge, [F('Non ✗', 13, c.rouge), S('plus grosse section :', 9.5, '#b03a2e'), F('S = 2 ou √3 × ρ L I cos φ / ΔU', 9.5, c.rouge)], { op: .08 })];
  D.carte2 = V.fig(396, h, 'Dans l\'ordre : <b>①</b> la résistance du câble, <b>②</b> la chute en volts (2 en mono, √3 en tri), <b>③</b> en %, <b>④</b> on compare à la limite. Si c\'est trop, on grossit la section.');
  /* c3 Courants de court-circuit */
  h = ['<circle cx="24" cy="30" r="14" fill="' + c.bleu + '" fill-opacity=".12" stroke="' + c.bleu + '" stroke-width="1.6"/>', T(24, 35, '~', { s: 15, w: 700, c: c.bleu }), V.Ln(38, 30, 86, 30, c.noir, 3),
    '<circle cx="100" cy="30" r="13" fill="none" stroke="' + c.violet + '" stroke-width="2"/><circle cx="116" cy="30" r="13" fill="none" stroke="' + c.violet + '" stroke-width="2"/>', V.Ln(129, 30, 262, 30, c.noir, 3),
    '<path d="M282,12 L270,32 L281,32 L272,50 L294,26 L283,26 L292,12 Z" fill="' + c.rouge + '"/>',
    T(24, 60, 'amont', { s: 10, w: 600, c: c.bleu }), T(108, 60, 'transfo S_{n}, u_{cc}', { s: 10, w: 600, c: c.violet }), T(196, 22, 'câble (R, X)', { s: 10, w: 600 }), T(284, 66, 'défaut', { s: 10, w: 700, c: c.rouge }),
    T(170, 86, 'Plus il y a d\'impédance avant le défaut, plus I_{cc} est petit', { s: 10.5, w: 600 }),
    T(85, 110, 'Méthode rapide', { s: 11.5, w: 700, c: c.violet }), T(85, 123, '(transfo seul)', { s: 9.5, c: c.gris }), T(255, 110, 'Méthode complète', { s: 11.5, w: 700, c: c.bleu }), T(255, 123, '(toutes les impédances)', { s: 9.5, c: c.gris }),
    B(6, 132, 158, 44, c.violet, [F('I_{n} = S_{n} / (√3 × U_{2})', 11.5), '~courant nominal']), A(85, 176, 85, 204),
    B(6, 206, 158, 58, c.violet, [F('I_{cc} ≈ I_{n} × 100 / u_{cc}', 11.5), '~u_{cc} en % (ex. 4 %)', S('ou I_{n} / 0,04', 9.5)]),
    B(176, 132, 158, 44, c.bleu, [F('R_{tot} = R_{1} + R_{2} + …', 11.5), F('X_{tot} = X_{1} + X_{2} + …', 11.5)]), A(255, 176, 255, 186),
    B(176, 188, 158, 34, c.bleu, [F('Z_{tot} = √(R_{tot}² + X_{tot}²)', 11.5)]), A(255, 222, 255, 230), B(176, 232, 158, 32, c.bleu, [F('I_{cc3} = U / (√3 × Z_{tot})', 11.5)]),
    A(85, 264, 140, 284), A(255, 264, 200, 284), B(6, 286, 328, 36, c.turq, ['S_{cc} = √3 × U × I_{cc}', '~puissance de court-circuit (VA)']), A(170, 322, 170, 336),
    B(6, 338, 328, 44, c.vert, [F('Disjoncteur : I_{cu} ≥ I_{cc} présumé ✓', 13, c.vert), '~I_{cu} = pouvoir de coupure : il doit couper le pire courant'])];
  D.carte3 = V.fig(388, h, 'Deux chemins pour trouver <b>I<sub>cc</sub></b> : <b style="color:#8e44ad">rapide</b> avec le transfo seul, ou <b style="color:#2980b9">complet</b> en additionnant les R et les X. À la fin, on vérifie que le disjoncteur sait couper ce courant.');
  /* c4 Bilan des puissances */
  h = [T(128, 16, 'Monophasé', { s: 11.5, w: 700 }), T(262, 16, 'Triphasé', { s: 11.5, w: 700 })];
  [['P', 'W', c.bleu, 'U × I × cos φ', '√3 × U × I × cos φ'], ['Q', 'var', c.rouge, 'U × I × sin φ', '√3 × U × I × sin φ'], ['S', 'VA', c.vert, 'U × I', '√3 × U × I']].forEach(function(r, k){
    var y = 24 + k * 38;
    h.push(B(6, y, 50, 32, r[2], [F(r[0], 15, r[2]), S(r[1], 9)], { op: .18 }), B(62, y, 132, 32, r[2], [F(r[3], 11.5)], { op: .07, sw: 1.2 }), B(200, y, 134, 32, r[2], [F(r[4], 11.5)], { op: .07, sw: 1.2 }));
  });
  h.push(T(170, 152, 'Triangle : S² = P² + Q²  ·  cos φ = P / S  ·  Q = P × tan φ', { s: 10.5, w: 700 }), T(8, 178, 'Plusieurs récepteurs', { w: 700, c: c.violet, a: 'start' }),
    B(6, 186, 160, 36, c.bleu, [F('P_{tot} = P_{1} + P_{2} + …', 11.5)]), B(174, 186, 160, 36, c.rouge, [F('Q_{tot} = Q_{1} + Q_{2} + …', 11.5)]), A(86, 222, 140, 238), A(254, 222, 200, 238),
    B(6, 240, 328, 34, c.vert, ['S_{tot} = √(P_{tot}² + Q_{tot}²)']), T(170, 290, '⚠ on additionne les P et les Q, jamais les S', { s: 11, w: 700, c: c.rouge }), A(110, 296, 90, 308), A(230, 296, 250, 308),
    B(6, 310, 160, 34, c.noir, [F('cos φ = P_{tot} / S_{tot}', 11.5)], { op: .06, sw: 1.2 }), B(174, 310, 160, 34, c.noir, [F('I = S_{tot} / (√3 × U)', 11.5)], { op: .06, sw: 1.2 }),
    B(6, 354, 328, 40, c.orange, [F('η = P_{utile} / P_{absorbée}', 13), '~P_{absorbée} = P_{utile} / η']), T(170, 414, '1 kW = 1 000 W  ·  1 kVA = 1 000 VA  ·  1 kvar = 1 000 var', { s: 10, w: 600, c: c.gris }));
  D.carte4 = V.fig(422, h, 'Le tableau donne les 3 puissances : en triphasé on ajoute juste <b>√3</b>. Pour plusieurs appareils, on fait la somme des <b style="color:#2980b9">P</b> et des <b style="color:#e74c3c">Q</b>, puis on calcule <b style="color:#27ae60">S</b> avec Pythagore.');
  /* c5 Compensation */
  h = [B(6, 8, 160, 40, c.rouge, [F('cos φ_{1}', 13, c.rouge), '~avant (souvent faible)']), B(174, 8, 160, 40, c.vert, [F('cos φ_{2}', 13, c.vert), '~visé (ex. 0,93)']), A(86, 48, 140, 64), A(254, 48, 200, 64),
    B(6, 66, 328, 38, c.noir, [F('tan φ = tan(arccos(cos φ))', 12), '~à la calculatrice : tan(cos⁻¹(…))'], { op: .06, sw: 1.2 }), A(170, 104, 170, 118),
    B(6, 120, 328, 46, c.violet, [F('Q_{c} = P × (tan φ_{1} − tan φ_{2})', 14, c.violet), '~P en kW → Q_{c} en kvar  ·  ou  Q_{c} = Q_{1} − Q_{2}'], { sw: 2 }), A(100, 166, 96, 182), A(260, 166, 264, 182),
    B(6, 184, 180, 70, c.bleu, [F('Capacité C', 11.5, c.bleu), F('triangle : C = Q_{c} / (3 U² ω)', 10.5), F('étoile : C = Q_{c} / (U² ω)', 10.5), S('ω = 2π f', 10)]),
    B(194, 184, 140, 70, c.turq, [F('Courant batterie', 11.5, c.turq), F('tri : I_{c} = Q_{c} / (√3 U)', 10.5), F('mono : I_{c} = Q_{c} / U', 10.5)]), A(170, 254, 170, 268),
    B(6, 270, 328, 58, c.vert, [F('Après compensation', 12, c.vert), F('Q_{2} = Q_{1} − Q_{c}  ·  S_{2} = √(P² + Q_{2}²)', 11.5), '~P ne change pas · S et le courant baissent ✓']),
    T(170, 348, 'Pourquoi ? Moins de courant → câbles moins chargés, pas de pénalités', { s: 10, w: 600, c: c.gris })];
  D.carte5 = V.fig(356, h, 'On part des deux cos φ (<b style="color:#e74c3c">avant</b> et <b style="color:#27ae60">visé</b>), on passe en tan φ, et la formule du milieu donne <b style="color:#8e44ad">Q<sub>c</sub></b>. Ensuite seulement : la capacité, le courant de la batterie, et ce qui change après.');
  /* c6 Méthode */
  h = [V.Ln(24, 26, 24, 286, '#cfd6df', 3)];
  [['Lire', 'repère les données, les unités et la question', '👀', c.bleu], ['Convertir', 'kW → W, kVA → VA, % → nombre (5 % = 0,05)', '🔁', c.turq], ['Choisir', 'mono ou tri ? étoile ou triangle ? quelle formule ?', '🎯', c.violet],
   ['Calculer', 'écris la formule en lettres, puis remplace', '✏️', c.orange], ['Vérifier', 'la bonne unité ? un résultat logique ?', '🔍', c.rouge], ['Conclure', 'encadre le résultat + une phrase avec l\'unité', '✅', c.vert]].forEach(function(s, k){
    var y = 26 + k * 52;
    h.push(N(24, y, k + 1, s[3], 15), B(48, y - 21, 286, 42, s[3], [F(s[2] + '  ' + s[0], 13, s[3]), S(s[1], 10.5, c.noir)], { a: 'start', op: .1, sw: 1.4 }));
  });
  D.carte6 = V.fig(312, h, 'Les 6 étapes, toujours dans le même ordre. La plus importante : <b>écrire la formule en lettres avant les chiffres</b>, ça évite la moitié des erreurs.');
  SITE.ajouts.electrotechnique.chapitres.push({ id: 'c1', schemas: { fiche: ['carte1'] } }, { id: 'c2', schemas: { fiche: ['carte2'] } }, { id: 'c3', schemas: { fiche: ['carte3'] } }, { id: 'c4', schemas: { fiche: ['carte4'] } }, { id: 'c5', schemas: { fiche: ['carte5'] } }, { id: 'c6', schemas: { methode: ['carte6'] } });
})(window.RZV);

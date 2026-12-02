/* =====================================================================
   LISTE DES MATIÈRES — Révisions BTS Électrotechnique
   ---------------------------------------------------------------------
   Ce fichier ne contient QUE la liste des matières (ordre, nom, couleur).
   Le contenu de chaque matière est dans contenu/<id>.js.
   L'ordre ici = l'ordre des tuiles sur l'accueil.
   ===================================================================== */

SITE.infos = {
  titre: "Révisions BTS Électrotechnique",
  // Ce qu'il faut envoyer ensuite à Claude (affiché sur l'accueil)
  prochainEnvoi: "Ton prochain cours (autre matière ou nouveau chapitre d'électrotech) : clique sur « À compléter » puis dépose tes photos ou ton PDF dans le dossier Drive",
  // Sous-dossier Drive « 📥 Dépose tes cours ici » où la classe dépose ses cours (lu par Claude toutes les heures)
  depotDrive: "https://drive.google.com/drive/folders/1v1HZEUbMCAuWMpYHezFS6QNLxeuOOjEk",
  miseAJour: "30/11/2026"
};

SITE.matieres = [
  { id: "electrotechnique",  nom: "Électrotechnique",                      icone: "⚡",  couleur: "#F5B400" },
  { id: "physique",          nom: "Physique appliquée",                    icone: "🧲", couleur: "#22C7B8" },
  { id: "maths",             nom: "Mathématiques",                         icone: "📐", couleur: "#5B8CFF" },
  { id: "maintenance",       nom: "Analyse, diagnostic et maintenance",    icone: "🔧", couleur: "#4FD67A" },
  { id: "projet",            nom: "Projet",                                icone: "🛠️", couleur: "#FF8A3D" },
  { id: "anglais-technique", nom: "Anglais technique (électrotechnique)",  icone: "🔌", couleur: "#F06FB8" },
  { id: "anglais",           nom: "Anglais",                               icone: "🇬🇧", couleur: "#FF5A5F" },
  { id: "culture-generale",  nom: "Culture générale et expression",        icone: "✍️", couleur: "#A88BFA" }
];

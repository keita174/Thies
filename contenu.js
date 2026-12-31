/* =====================================================================
   CONTENU DU SITE REBT — LE SEUL FICHIER À MODIFIER
   ---------------------------------------------------------------------
   Remplace simplement les valeurs entre guillemets par les vraies
   informations du bureau. Les lignes "À REMPLACER" sont à compléter.
   Ne touche pas aux autres fichiers (index.html, style.css, app.js).
   Pour les photos : place les fichiers dans le dossier "images/" puis
   écris par exemple photo: "images/president.jpg".
   Pour WhatsApp : numéro international sans + ni espaces,
   ex. "221771234567".
   ===================================================================== */
window.REBT = {

  /* ---------- Identité & contacts du bureau ---------- */
  association: {
    nom: "Rassemblement des Étudiants de Bargny à Thiès",
    acronyme: "REBT",
    promotion: "2026–2027",           // À REMPLACER : année en cours
    devise: "De Bargny à Thiès, personne n’arrive seul.",
    presentation: "Le REBT rassemble les étudiants originaires de Bargny qui étudient à Thiès. Chaque année, nous accueillons les nouveaux bacheliers venus de Bargny, les guidons pour leur premier contact à Thiès et les accompagnons lors de la première visite de leur appartement.",
    logo: "images/logo.jpg",
    whatsapp: "221785764844",        // Secrétaire général — contact général du bureau
    whatsapp2: "221781343308",       // 2e numéro WhatsApp du bureau
    whatsappAccueil: "221781343308", // Président commission social — accueil & visites (formulaire)
    email: "rebt.contact@gmail.com",
    facebook: "https://facebook.com/REBTpage",
    instagram: "",                   // À REMPLACER : lien Instagram
    latitude: 14.79704,              // Point de rassemblement REBT à Thiès
    longitude: -16.90859,
    itineraire: "https://www.google.com/maps/dir/?api=1&origin=My+Location&destination=14.79704,-16.90859",
    carteLegende: "Carte de Thiès : point de rassemblement du REBT (14.79704, -16.90859) et quartiers où logent les étudiants de Bargny."
  },

  /* ---------- Espace Bureau : accès protégé par mot de passe ----------
     Mot de passe commun aux 3 responsables : Rebt2027
     Le mot de passe n'est pas stocké en clair : seul le hash SHA-256(sel + mot de passe)
     figure ici (sur le mot de passe en minuscules, sans majuscule ni espace). Pour le changer, vois PUBLIER.md.
  ------------------------------------------------------------------- */
  comptesBureau: [
    {
      cle: "president",
      role: "Président",
      nom: "Alioune Badara Boye",
      sel: "REBT-2026-PRESIDENT",
      hash: "04fd617095fe0bd608416ec65ea0b31d9ba289ab584da9d2d529ea74d4d6ba88"
    },
    {
      cle: "sg",
      role: "Secrétaire général",
      nom: "Hawlatou Ba",
      sel: "REBT-2026-SG",
      hash: "a5b2479b1386b35f23b9513351bc8d934abe651ef390e6a12afbe41c75d88369"
    },
    {
      cle: "social",
      role: "Président commission social",
      nom: "Ousmane Gueye",
      sel: "REBT-2026-SOCIAL",
      hash: "76700ff909f541b0612a1219c3893e52d181df06831868c1b03bc04a5867b312"
    }
  ],

  /* ---------- Chiffres clés (affichés sous le titre) ---------- */
  chiffres: [
    { valeur: "12", label: "années d’accueil" },              // À REMPLACER
    { valeur: "300+", label: "étudiants accompagnés" },        // À REMPLACER
    { valeur: "8", label: "membres au bureau" },               // À REMPLACER
    { valeur: "100%", label: "accompagnement gratuit" }
  ],

  /* ---------- Résumé affiché dans la carte du héros ---------- */
  heroEtapes: [
    "Tu quittes Bargny avec ta checklist",
    "On t’accueille à ton arrivée à Thiès (premier CAD)",
    "On visite ton appartement avec toi",
    "Tu rejoins la communauté REBT et ses activités"
  ],
  heroConfiance: [
    "Membres du bureau joignables sur WhatsApp",
    "Conseils logement & quartiers"
  ],

  /* ---------- Diaporama de l'écran d'accueil (photos de danse) ----------
     Uniquement les 11 photos choisies, dans l'ordre indiqué.
     Pour en ajouter ou en retirer, modifie simplement cette liste.
     Laisse [] pour revenir à toutes les photos de l'événement du 22/04/2025.
  ------------------------------------------------------ */
  heroDiaporama: [
    "images/hero/IMG-20250422-WA0155.jpg",
    "images/hero/IMG-20250422-WA0161.jpg",
    "images/hero/IMG-20250422-WA0152.jpg",
    "images/hero/IMG-20250422-WA0162.jpg",
    "images/hero/IMG-20250422-WA0165.jpg",
    "images/hero/IMG-20250422-WA0169.jpg",
    "images/hero/IMG-20250422-WA0171.jpg",
    "images/hero/IMG-20250422-WA0174.jpg",
    "images/hero/IMG-20250422-WA0181.jpg",
    "images/hero/IMG-20250422-WA0192.jpg",
    "images/hero/IMG-20250422-WA0190.jpg"
  ],
  heroDiaporamaDelai: 4200,   // millisecondes entre deux photos

  /* ---------- Parcours d'accueil (étapes) ---------- */
  etapes: [
    {
      titre: "Avant de quitter Bargny",
      meta: "Depuis chez toi",
      description: "Prépare tes documents et contacte le bureau pour annoncer ta date d’arrivée. On te confirme le point de rendez-vous et un membre référent.",
      points: [
        "Pièce d’identité, extrait de naissance, leviers / relevés de notes et attestations",
        "Ton numéro WhatsApp actif et la batterie chargée",
        "Un budget prévu pour le transport, la caution et le premier mois"
      ],
      astuce: "Envoie ta demande sur WhatsApp dès que ta date d’arrivée est connue : le bureau organise les créneaux d’accueil à l’avance."
    },
    {
      titre: "Trajet Bargny → Thiès",
      meta: "Transport",
      description: "Depuis Bargny, descends à la gare de Thiès, puis rejoins le point de rassemblement du REBT (itinéraire Google Maps disponible plus bas sur cette page). Préviens le bureau quand tu es en route.",
      points: [
        "Descente à la gare de Thiès",
        "Car rapide : environ 500 à 700 F · Taxi : environ 1 000 à 1 500 F (tarifs indicatifs, selon le point de départ)",
        "Garde le contact avec ton référent REBT pendant le trajet et vérifie le point de rendez-vous convenu",
        "Ne te laisse pas orienter vers un logement inconnu sans visite accompagnée"
      ],
      astuce: "À l’arrivée à la gare de Thiès, ne prends pas un taxi ou un logement proposé au hasard : rejoins d’abord le point de rassemblement REBT ou appelle le Président commission social (Ousmane Gueye) au +221 78 134 33 08."
    },
    {
      titre: "Premier CAD : accueil à l’arrivée à Thiès",
      meta: "Point de rendez-vous",
      description: "Un membre du bureau t’accueille au point de rendez-vous fixé. Il t’oriente pour le premier contact : campus, démarches, quartiers, transport local et hébergement provisoire si besoin.",
      points: [
        "Rencontre avec le référent du bureau",
        "Orientation vers ton établissement et les démarches d’inscription",
        "Présentation des quartiers où les étudiants de Bargny logent"
      ],
      astuce: "En cas de retard ou de changement d’heure, écris directement sur le WhatsApp du bureau."
    },
    {
      titre: "Première visite d’appartement accompagnée",
      meta: "Logement",
      description: "Avant de payer quoi que ce soit, un membre du REBT t’accompagne visiter l’appartement : état des lieux, eau/électricité, quartier, sécurité, bail et loyer.",
      points: [
        "Visite en présence d’un étudiant qui connaît les lieux",
        "Vérification du contrat de location et de la caution",
        "Conseils pour éviter les arnaques et les mauvaises surprises"
      ],
      astuce: "Ne verse jamais une avance avant d’avoir visité et vérifié le logement avec le bureau."
    },
    {
      titre: "Installation & intégration",
      meta: "La suite",
      description: "Une fois installé, tu rejoins le groupe des étudiants de Bargny à Thiès, les activités de l’année et l’entraide entre promotions.",
      points: [
        "Inscription au groupe WhatsApp des membres",
        "Accès aux ressources, contacts utiles et créneaux d’entraide",
        "Participation aux activités et à l’accueil de la promotion suivante"
      ],
      astuce: "Garde les contacts du bureau : ils restent disponibles toute l’année, pas seulement à la rentrée."
    }
  ],

  /* ---------- Points de rendez-vous ---------- */
  pointsRendezVous: [
    {
      nom: "Point de rassemblement du REBT — Thiès",
      adresse: "Coordonnées : 14.79704, -16.90859",
      repere: "Point de rassemblement officiel du REBT (itinéraire Google Maps disponible ci-dessous)",
      horaire: "À REMPLACER : ex. Tous les samedis de 9h à 13h",
      maps: "https://www.google.com/maps/dir/?api=1&origin=My+Location&destination=14.79704,-16.90859"
    }
  ],

  /* ---------- Quartiers / cités ---------- */
  quartiers: [
    {
      nom: "Quartier / cité 1 — À REMPLACER",
      description: "À REMPLACER : ambiance, proximité campus, transports, ce qu’il faut savoir.",
      loyer: "À REMPLACER : fourchette de loyer mensuel",
      transport: "À REMPLACER : accès / transport",
      maps: "https://www.google.com/maps/search/?api=1&query=Thies+Senegal"
    },
    {
      nom: "Quartier / cité 2 — À REMPLACER",
      description: "À REMPLACER : informalités sur le quartier, points de repère, sécurité.",
      loyer: "À REMPLACER",
      transport: "À REMPLACER",
      maps: "https://www.google.com/maps/search/?api=1&query=Thies+Senegal"
    }
  ],

  /* ---------- Checklist de visite d'appartement ---------- */
  checklist: [
    {
      titre: "Avant de partir visiter",
      items: [
        "Prendre sa pièce d’identité et son téléphone chargé",
        "Noter le budget maximum (loyer + caution + eau/électricité)",
        "Être accompagné d’un membre du REBT",
        "Demander le prix exact : loyer, caution, avance, charges"
      ]
    },
    {
      titre: "Sur place : à vérifier",
      items: [
        "État des portes, fenêtres, serrures, plomberie et prises",
        "Arrivée d’eau, électricité, compteurs et éclairage",
        "Voisinage, accès la nuit, sécurité du quartier",
        "Distance réelle jusqu’au campus et moyens de transport"
      ]
    },
    {
      titre: "Documents & argent",
      items: [
        "Exiger un reçu pour chaque paiement",
        "Lire le contrat (durée, préavis, conditions de récupération de la caution)",
        "Faire un état des lieux écrit ou photo avant d’emménager",
        "Ne jamais payer une avance avant la visite et l’accord du bureau"
      ]
    },
    {
      titre: "Questions à poser",
      items: [
        "Qui est le propriétaire / le gérant, et où le joindre ?",
        "La caution est-elle remboursable, et à quelles conditions ?",
        "Y a-t-il des frais cachés (gardien, ordures, eau) ?",
        "Puis-je parler à un autre étudiant qui y habite ?"
      ]
    }
  ],

  /* ---------- Créneaux d'accueil & visites ---------- */
  creneaux: [
    {
      date: "À REMPLACER — ex. Samedi 5 septembre 2026",
      horaire: "9h00 – 13h00",
      lieu: "Point d’accueil principal, Thiès",
      responsable: "Responsable Accueil (À REMPLACER)",
      statut: "Ouvert"
    },
    {
      date: "À REMPLACER — ex. Samedi 12 septembre 2026",
      horaire: "9h00 – 13h00",
      lieu: "Visites d’appartements accompagnées",
      responsable: "Responsable Logement (À REMPLACER)",
      statut: "Sur inscription WhatsApp"
    }
  ],

  /* ---------- Le Bureau ---------- */
  bureau: [
    { poste: "Président", nom: "Alioune Badara Boye", role: "Coordination générale et représentation du REBT", telephone: "221765990802", photo: "" },
    { poste: "Secrétaire général", nom: "Hawlatou Ba", role: "Suivi des membres, comptes rendus et communications", telephone: "221785764844", photo: "" },
    { poste: "Trésorier", nom: "À REMPLACER", role: "Gestion des cotisations et du budget des activités", telephone: "", photo: "" },
    { poste: "Président commission social", nom: "Ousmane Gueye", role: "Accueil des nouveaux et accompagnement aux visites d’appartement", telephone: "221781343308", photo: "" },
    { poste: "Responsable Activités", nom: "À REMPLACER", role: "Organisation des événements et sorties de l’année", telephone: "", photo: "" },
    { poste: "Responsable Communication", nom: "À REMPLACER", role: "Site web, réseaux sociaux et groupe WhatsApp", telephone: "", photo: "" }
  ],

  /* ---------- Activités ---------- */
  activites: [
    {
      titre: "Accueil des nouveaux bacheliers",
      categorie: "Accueil",
      date: "Septembre — À REMPLACER",
      description: "Réception des étudiants venus de Bargny, premier CAD, orientation et visites de logements.",
      lieu: "Thiès",
      image: ""
    },
    {
      titre: "Journée d’intégration & rencontre des promotions",
      categorie: "Rencontre",
      date: "Octobre — À REMPLACER",
      description: "Moment de convivialité pour que les nouveaux rencontrent les aînés et s’intègrent au REBT.",
      lieu: "À REMPLACER",
      image: ""
    },
    {
      titre: "Atelier « Trouver et visiter un logement »",
      categorie: "Formation",
      date: "À REMPLACER",
      description: "Conseils sur le bail, la caution, les quartiers et les précautions à prendre.",
      lieu: "À REMPLACER",
      image: ""
    },
    {
      titre: "Activité sportive / sortie culturelle",
      categorie: "Loisir",
      date: "À REMPLACER",
      description: "À REMPLACER : décris l’activité annuelle (football, sortie, visite, fête…).",
      lieu: "À REMPLACER",
      image: ""
    }
  ],

  /* ---------- Publications & annonces du bureau ----------
     Pour publier : copie un bloc { ... } ci-dessous et remplis les champs.
     - categorie : « Accueil », « Annonce », « Activité » ou « Ressource »
     - date : texte libre (ex. « 12 septembre 2026 ») — laisse "" si non précisée
     - image : chemin d'une photo dans images/ (facultatif)
     - lien / lienTexte : bouton vers une page, un PDF ou galerie.html (facultatif)
  ---------------------------------------------------------- */
  publications: [
    {
      titre: "Accueil des bacheliers de Bargny à Thiès : on t’accompagne",
      categorie: "Accueil",
      date: "",
      extrait: "Chaque année, le bureau du REBT accueille les nouveaux bacheliers à leur arrivée à Thiès et les accompagne pour le premier contact et la première visite d’appartement.",
      texte: "Tu viens d’obtenir ton bac et tu vas étudier à Thiès ? Le REBT est là pour toi, gratuitement.\n\nAvant de partir : prépare tes pièces et écris au bureau pour annoncer ta date d’arrivée. À la gare de Thiès, rejoins le point de rendez-vous convenu (car rapide environ 500 à 700 F, taxi environ 1 000 à 1 500 F). Un membre du bureau t’accueille pour le premier CAD : orientation, campus, démarches et quartiers.\n\nPour la première visite d’appartement, un représentant t’accompagne afin de vérifier le logement, le quartier, le bail et la caution avant tout paiement.\n\nContact : Hawlatou Ba (SG) +221 78 576 48 44 · Ousmane Gueye (Président commission social) +221 78 134 33 08.",
      image: "images/evenement/IMG-20250422-WA0155.jpg",
      lien: "#bureau",
      lienTexte: "Contacter le bureau"
    },
    {
      titre: "Premier CAD & visite de logement : nos conseils",
      categorie: "Ressource",
      date: "",
      extrait: "Ne verse jamais une avance avant d’avoir visité l’appartement avec un membre du bureau. Notre checklist t’aide à vérifier l’essentiel.",
      texte: "Le « premier CAD », c’est l’accompagnement en deux temps : à ton arrivée à Thiès pour l’orientation, puis lors de la première visite de l’appartement.\n\nAvant de signer ou de payer : vérifie l’état des lieux, l’eau et l’électricité, la sécurité du quartier, le contrat de location et la caution. Ne te laisse pas orienter vers un logement inconnu sans visite accompagnée.\n\nTu trouves la checklist complète et les créneaux d’accueil dans la section « Logement & carte » de ce site.",
      image: "",
      lien: "#logement",
      lienTexte: "Voir la checklist et les repères"
    },
    {
      titre: "Galerie & Souvenirs : revivez les moments du REBT",
      categorie: "Activité",
      date: "",
      extrait: "Photos de notre événement, souvenirs de la communauté et archive complète à télécharger.",
      texte: "La vie du REBT, ce sont aussi les retrouvailles, les rires et l’entraide de la communauté de Bargny à Thiès.\n\nRetrouve la sélection de photos dans la galerie dédiée, avec possibilité d’afficher les images en grand, de copier le lien de partage ou de télécharger toute l’archive en ZIP.",
      image: "images/evenement/IMG-20250422-WA0177.jpg",
      lien: "galerie.html",
      lienTexte: "Ouvrir la galerie & souvenirs"
    }
  ],

  /* ---------- Ressources & liens ---------- */
  ressources: [
    { titre: "Guide des opportunités d’études à Thiès (PDF)", description: "Universités, écoles, instituts, filières et spécialités disponibles à Thiès.", lien: "docs/guide_etudes_thies_2025.pdf", type: "Guide PDF" },
    { titre: "Galerie & Souvenirs — Photos de l’événement (92 photos)", description: "Page dédiée avec galerie complète et téléchargement de l’archive ZIP.", lien: "galerie.html", type: "Galerie" },
    { titre: "Trajet Bargny → Thiès & tarifs indicatifs", description: "Descente à la gare de Thiès : car rapide 500–700 F, taxi 1 000–1 500 F.", lien: "#parcours", type: "Transport" },
    { titre: "Checklist « Arriver à Thiès » (à imprimer)", description: "La liste des documents et réflexes pour le premier jour.", lien: "#logement", type: "Guide" },
    { titre: "Demander un accompagnement sur WhatsApp", description: "Écris au Président commission social pour ta date d’arrivée et la visite de l’appartement.", lien: "#bureau", type: "Accompagnement" },
    { titre: "Facebook officiel du REBT", description: "Actualités, annonces et photos de l’association.", lien: "https://facebook.com/REBTpage", type: "Réseau social" },
    { titre: "À REMPLACER : lien vers le groupe WhatsApp des membres", description: "Ajoute ici le lien d’invitation au groupe officiel.", lien: "", type: "Communauté" }
  ],

  /* ---------- Contacts utiles ---------- */
  contactsUtiles: [
    { nom: "Bureau REBT — Secrétariat", categorie: "Association", telephone: "221785764844", adresse: "Thiès" },
    { nom: "Président commission social — Accueil & logement", categorie: "Accueil", telephone: "221781343308", adresse: "Thiès" },
    { nom: "Transport Bargny → Thiès — descente à la gare de Thiès", categorie: "Transport", telephone: "", adresse: "Car rapide 500–700 F · Taxi 1 000–1 500 F" },
    { nom: "À REMPLACER : établissement d’enseignement", categorie: "Études", telephone: "", adresse: "Thiès" }
  ],

  /* ---------- FAQ ---------- */
  faq: [
    {
      question: "L’accompagnement du REBT est-il gratuit ?",
      reponse: "Oui. Le REBT est une association d’étudiants bénévoles : l’accueil à l’arrivée et la première visite d’appartement sont gratuits."
    },
    {
      question: "Comment faire pour être accueilli à mon arrivée à Thiès ?",
      reponse: "Écris directement au bureau sur WhatsApp en indiquant ta date et ton heure d’arrivée : un membre te confirme le point de rendez-vous."
    },
    {
      question: "Le bureau trouve-t-il l’appartement à ma place ?",
      reponse: "Le bureau ne loue pas d’appartement et ne perçoit aucune commission. En revanche, un membre t’accompagne visiter le logement que tu as trouvé, vérifie les points importants et t’aide à éviter les arnaques."
    },
    {
      question: "Puis-je contacter le bureau après mon installation ?",
      reponse: "Bien sûr. Le bureau reste joignable toute l’année sur WhatsApp pour les questions de logement, d’orientation, d’activités ou d’entraide."
    },
    {
      question: "Comment rejoindre le bureau ou participer aux activités ?",
      reponse: "Écris-nous sur WhatsApp : nous t’informons des réunions, des créneaux d’accueil et des activités de l’année."
    }
  ],

  /* ---------- Galerie photos d'un événement ---------- */
  galerieEvenement: {
    titre: "Photos de l’événement REBT",
    description: "Souvenirs de l’événement du REBT : clique sur une photo pour l’agrandir, ou télécharge toute la galerie.",
    zip: "images/photos_evenement.zip",
    /* Vidéos des pas de danse (lecture au clic, sans alourdir l’accueil) */
    videos: [
      { src: "videos/REBT-danse-2025-01.mp4", titre: "Pas de danse — moment 1", affiche: "images/hero/IMG-20250422-WA0155.jpg" },
      { src: "videos/REBT-danse-2025-02.mp4", titre: "Pas de danse — moment 2", affiche: "images/hero/IMG-20250422-WA0161.jpg" },
      { src: "videos/REBT-danse-2025-03.mp4", titre: "Pas de danse — moment 3", affiche: "images/hero/IMG-20250422-WA0165.jpg" },
      { src: "videos/REBT-danse-2025-04.mp4", titre: "Pas de danse — moment 4", affiche: "images/hero/IMG-20250422-WA0190.jpg" }
    ],
    aLaUne: ["images/evenement/REBT-2026-12-30-02.jpg", "images/evenement/REBT-2026-12-30-08.jpg", "images/evenement/IMG-20250422-WA0155.jpg", "images/evenement/IMG-20250422-WA0159.jpg", "images/evenement/IMG-20250422-WA0177.jpg", "images/evenement/IMG-20250422-WA0182.jpg"],
    images: [
      "images/evenement/REBT-2026-12-30-01.jpg",
      "images/evenement/REBT-2026-12-30-02.jpg",
      "images/evenement/REBT-2026-12-30-03.jpg",
      "images/evenement/REBT-2026-12-30-04.jpg",
      "images/evenement/REBT-2026-12-30-05.jpg",
      "images/evenement/REBT-2026-12-30-06.jpg",
      "images/evenement/REBT-2026-12-30-07.jpg",
      "images/evenement/REBT-2026-12-30-08.jpg",
      "images/evenement/REBT-2026-12-30-09.jpg",
      "images/evenement/REBT-2026-12-30-10.jpg",
      "images/evenement/REBT-2026-12-30-11.jpg",
      "images/evenement/REBT-2026-12-30-12.jpg",
      /* ---------- Photos d’origine (événement 2025) ---------- */
      "images/evenement/IMG-20250422-WA0105.jpg",
      "images/evenement/IMG-20250422-WA0109.jpg",
      "images/evenement/IMG-20250422-WA0118.jpg",
      "images/evenement/IMG-20250422-WA0133.jpg",
      "images/evenement/IMG-20250422-WA0134.jpg",
      "images/evenement/IMG-20250422-WA0140.jpg",
      "images/evenement/IMG-20250422-WA0149.jpg",
      "images/evenement/IMG-20250422-WA0150.jpg",
      "images/evenement/IMG-20250422-WA0151.jpg",
      "images/evenement/IMG-20250422-WA0152.jpg",
      "images/evenement/IMG-20250422-WA0153.jpg",
      "images/evenement/IMG-20250422-WA0154.jpg",
      "images/evenement/IMG-20250422-WA0155.jpg",
      "images/evenement/IMG-20250422-WA0156.jpg",
      "images/evenement/IMG-20250422-WA0158.jpg",
      "images/evenement/IMG-20250422-WA0159.jpg",
      "images/evenement/IMG-20250422-WA0160.jpg",
      "images/evenement/IMG-20250422-WA0161.jpg",
      "images/evenement/IMG-20250422-WA0162.jpg",
      "images/evenement/IMG-20250422-WA0163.jpg",
      "images/evenement/IMG-20250422-WA0164.jpg",
      "images/evenement/IMG-20250422-WA0165.jpg",
      "images/evenement/IMG-20250422-WA0166.jpg",
      "images/evenement/IMG-20250422-WA0167.jpg",
      "images/evenement/IMG-20250422-WA0168.jpg",
      "images/evenement/IMG-20250422-WA0169.jpg",
      "images/evenement/IMG-20250422-WA0170.jpg",
      "images/evenement/IMG-20250422-WA0171.jpg",
      "images/evenement/IMG-20250422-WA0172.jpg",
      "images/evenement/IMG-20250422-WA0173.jpg",
      "images/evenement/IMG-20250422-WA0174.jpg",
      "images/evenement/IMG-20250422-WA0175.jpg",
      "images/evenement/IMG-20250422-WA0176.jpg",
      "images/evenement/IMG-20250422-WA0177.jpg",
      "images/evenement/IMG-20250422-WA0178.jpg",
      "images/evenement/IMG-20250422-WA0179.jpg",
      "images/evenement/IMG-20250422-WA0180.jpg",
      "images/evenement/IMG-20250422-WA0181.jpg",
      "images/evenement/IMG-20250422-WA0182.jpg",
      "images/evenement/IMG-20250422-WA0183.jpg",
      "images/evenement/IMG-20250422-WA0184.jpg",
      "images/evenement/IMG-20250422-WA0185.jpg",
      "images/evenement/IMG-20250422-WA0186.jpg",
      "images/evenement/IMG-20250422-WA0187.jpg",
      "images/evenement/IMG-20250422-WA0188.jpg",
      "images/evenement/IMG-20250422-WA0189.jpg",
      "images/evenement/IMG-20250422-WA0190.jpg",
      "images/evenement/IMG-20250422-WA0191.jpg",
      "images/evenement/IMG-20250422-WA0192.jpg",
      "images/evenement/IMG-20250422-WA0193.jpg",
      "images/evenement/IMG-20250422-WA0194.jpg",
      "images/evenement/IMG-20250422-WA0195.jpg",
      "images/evenement/IMG-20250422-WA0196.jpg",
      "images/evenement/IMG-20250422-WA0197.jpg",
      "images/evenement/IMG-20250422-WA0198.jpg",
      "images/evenement/IMG-20250422-WA0199.jpg",
      "images/evenement/IMG-20250422-WA0200.jpg",
      "images/evenement/IMG-20250422-WA0201.jpg",
      "images/evenement/IMG-20250422-WA0202.jpg",
      "images/evenement/IMG-20250422-WA0203.jpg",
      "images/evenement/IMG-20250422-WA0204.jpg",
      "images/evenement/IMG-20250422-WA0205.jpg",
      "images/evenement/IMG-20250422-WA0206.jpg",
      "images/evenement/IMG-20250422-WA0207.jpg",
      "images/evenement/IMG-20250422-WA0208.jpg",
      "images/evenement/IMG-20250422-WA0209.jpg",
      "images/evenement/IMG-20250422-WA0210.jpg",
      "images/evenement/IMG-20250422-WA0211.jpg",
      "images/evenement/IMG-20250422-WA0212.jpg",
      "images/evenement/IMG-20250422-WA0213.jpg",
      "images/evenement/IMG-20250422-WA0214.jpg",
      "images/evenement/IMG-20250422-WA0215.jpg",
      "images/evenement/IMG-20250422-WA0216.jpg",
      "images/evenement/IMG-20250422-WA0217.jpg",
      "images/evenement/IMG-20250422-WA0218.jpg",
      "images/evenement/IMG-20250422-WA0228.jpg",
      "images/evenement/IMG-20250422-WA0229.jpg",
      "images/evenement/IMG-20250515-WA0333.jpg",
      "images/evenement/WhatsApp Image 2025-06-22 à 09.48.49_84612464.jpg",
      "images/evenement/logo.jpg"
    ]
  },

  /* ---------- Boîte à avis anonymes ----------
     Laisse avisEndpoint vide pour le mode local (enregistré sur l'appareil + export).
     Pour une collecte vraiment partagée et anonyme en ligne, indique ici l'URL d'un
     formulaire sans compte (Formspree, Web3Forms, Google Forms, ou ton serveur PHP).
     Exemple : avisEndpoint: "https://formspree.io/f/abcdefgh"
  ---------------------------------------------------------- */
  avisEndpoint: "",

  /* ---------- Assistant IA ----------
     Par défaut : assistant conversationnel intégré, alimenté par les infos de ce
     fichier (gratuit, sans clé API, fonctionne hors-ligne et sur GitHub Pages).
     Pour brancher un vrai modèle génératif (Gemini, Claude, OpenAI…), renseigne
     l'URL d'un PROXY SÉCURISÉ (Cloudflare Worker, serveur PHP…).
     Ne mets JAMAIS une clé API dans ce fichier : il est public.
     Le proxy reçoit en POST : { "question": "...", "association": "REBT", "langue": "fr" }
     et doit répondre en JSON : { "reponse": "..." }.
  ---------------------------------------------------------- */
  assistantIA: {
    nom: "Assistant REBT",
    endpoint: ""
  },

  /* ---------- Texte de la section « Rejoindre » ---------- */
  joinText: "Étudiant de Bargny à Thiès, nouveau ou déjà installé : le REBT est ton point de repère. Rejoins l’association, participe aux activités et aide à accueillir la prochaine promotion.",

  /* ---------- Pied de page ---------- */
  footerDescription: "Accueil et accompagnement des étudiants de Bargny à Thiès, chaque année."
};

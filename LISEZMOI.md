# Site web du REBT — Rassemblement des Étudiants de Bargny à Thiès

## Fichiers
| Fichier | Rôle |
|---|---|
| `index.html` | Structure des pages (ne pas modifier pour le contenu) |
| `style.css` | Design responsive (couleurs, mise en page, impression) |
| `contenu.js` | **Le seul fichier à modifier** : textes, bureau, contacts, quartiers, activités, FAQ |
| `app.js` | Logique : formulaire → WhatsApp, carte, filtres, FAQ, apparitions au scroll |
| `navigation.js` | **Défilement cinématique** partagé : icônes d’accès rapide, barre de progression, repère de destination, surlignage de section, bouton « Retour en haut » |
| `hero-anim.js` | **Animations de l’écran d’accueil** : particules lumineuses, parallaxe souris et défilement, halo, tracé lumineux Bargny → Thiès |
| `assistant.js` | **Assistant REBT** : conversation en français sur les vraies données du site (accueil, transport, logement, bureau, galerie, avis…), suggestions de questions, boutons d’action, option proxy IA générative |
| `galerie.html` | **Page dédiée « Galerie & Souvenirs »** (lien direct, indépendant de WhatsApp) |
| `galerie.js` | Galerie photos, filtres, lightbox, copie du lien (commun aux 2 pages) |
| `images/evenement/` | 92 photos optimisées de l’événement + `photos_evenement.zip` |
| `docs/` | Guide PDF « Opportunités d’études à Thiès » |
| `images/` | Dépose ici les photos (bureau, activités) |
| `A_REMPLIR.md` | Fiche à remplir et à renvoyer pour que je mette à jour `contenu.js` |
| `bureau-publier.html` | **Espace Bureau protégé par mot de passe** (Président, SG, Président commission social) pour écrire/modifier les publications |
| `bureau-publier.js` | Connexion (hash SHA-256), gestion et export des publications |
| `PUBLIER.md` | Guide simple pour publier, changer les mots de passe et activer la boîte à avis anonymes |

## Mettre à jour le contenu
1. Ouvre `contenu.js` dans un éditeur (Bloc-notes, VS Code…).
2. Remplace chaque `À REMPLACER` par la vraie information.
3. Numéro WhatsApp : format international **sans `+` ni espaces** → `"221771234567"`.
4. Photos : mets le fichier dans `images/` puis écris `photo: "images/president.jpg"`.
5. Enregistre, puis recharge la page dans le navigateur (Ctrl+F5).

## Tester en local
Ouvre directement `index.html` dans le navigateur, ou :
```powershell
cd "C:\xampp\htdocs\PROJET SIG AIX\site_rebt"
python -m http.server 8000
```
Puis http://localhost:8000

## Mettre en ligne sur GitHub Pages
1. Créer un dépôt public vide, ex. `site-rebt`.
2. Dans ce dossier :
   ```powershell
   git init
   git add .
   git -c user.name="REBT" -c user.email="rebt@users.noreply.github.com" commit -m "Site REBT"
   git branch -M main
   git remote add origin https://github.com/<UTILISATEUR>/site-rebt.git
   git push -u origin main
   ```
3. GitHub → dépôt → **Settings** → **Pages** → *Deploy from a branch* → `main` / `/ (root)` → **Save**.
4. URL : `https://<UTILISATEUR>.github.io/site-rebt/`

## Fonctionnalités clés
- **Parcours d’accueil en 5 étapes** : départ Bargny → trajet → **premier CAD (accueil à l’arrivée)** → **visite d’appartement accompagnée** → installation.
- **Carte OpenStreetMap** de Thiès + fiches points de rendez-vous et quartiers avec lien itinéraire Google Maps.
- **Checklist imprimable** de visite d’appartement (avant / sur place / argent & documents / questions).
- **Formulaire d’accompagnement** qui compose automatiquement un message WhatsApp pour le bureau (aucune donnée stockée, aucun serveur).
- **Le Bureau** (photos, postes, contact WhatsApp direct), **Activités** filtrables avec galerie, **Ressources**, **Contacts utiles**, **FAQ**, bouton WhatsApp flottant.
- **Barre de navigation dédiée « Galerie & Souvenirs »** menant à `galerie.html` : souvenirs à la une, 92 photos filtrables, agrandissement, téléchargement ZIP, **section « Vidéos » avec les 4 vidéos des pas de danse** (lecture au clic, `preload="metadata"`, aucun chargement au démarrage) et bouton « Copier le lien de cette page » — sans passer par WhatsApp.
- **Partage soigné** : favicon (logo REBT), image d’aperçu `images/apercu-partage.jpg` (photo de danse) et balises Open Graph / Twitter sur les 3 pages, pour un bel aperçu quand le lien est envoyé sur WhatsApp ou Facebook.
- **Publications & annonces** avec filtres, fenêtre de lecture et **Espace Bureau protégé** (`bureau-publier.html`).
- **Boîte à avis anonymes** (`#avis`) : avis sur le REBT, le logement / appartement, l’accueil ou les activités, note facultative 1–5, sans nom ni numéro ; mode local + export ou envoi anonyme en ligne via `avisEndpoint` dans `contenu.js`.
- **Navigation cinématique** : cliquer une icône d’accès rapide ou un lien du menu déclenche un défilement fluide acceleré/décéléré, avec vague lumineuse sur l’icône, badge de destination + barre de progression, mise en valeur de la section à l’arrivée, lien actif souligné, barre de lecture en haut et bouton « Retour en haut » avec anneau de progression (compatible mobile et `prefers-reduced-motion`).
- **Écran d’accueil animé** : **diaporama photo des pas de danse** (les 11 photos choisies dans `images/hero/`, dans l’ordre de `heroDiaporama` dans `contenu.js`, en fondu croisé avec commandes ‹ › et pause), entrée chorégraphiée du titre, voile sombre uniquement à gauche pour la lisibilité, mouvement lent Ken Burns, particules dorées et turquoise réactives à la souris, tracé lumineux « Bargny → Thiès », vagues lébou animées, halo doré, reflet sur les boutons, parallaxe fluide (souris + défilement) et cascade d’apparition des icônes d’accès rapide — tout se met en pause hors écran et respecte `prefers-reduced-motion`.
- **Assistant IA intégré** : bouton « ✦ Assistant IA » en bas à gauche et dans le menu (présent sur les 3 pages). Il répond immédiatement, sans clé ni coût, à partir de `contenu.js` ; tolère les fautes d’accent/d’orthographe et propose des raccourcis vers les sections, WhatsApp et les documents. Pour brancher un vrai modèle génératif, renseigne `assistantIA.endpoint` dans `contenu.js` avec l’URL d’un proxy sécurisé (jamais de clé API dans le site public).
- La section « Demander un accompagnement » (`#demande`) est **masquée sur l’accueil** pour alléger la page ; les boutons correspondants ouvrent le choix des 2 numéros WhatsApp du bureau. Pour la réafficher, supprime la ligne `#demande{display:none!important}` dans `style.css`.
- La carte blanche « Accompagnement gratuit / Ton premier jour à Thiès » a été **retirée du hero** pour laisser les photos de danse entièrement visibles ; les boutons d’accompagnement du hero ouvrent le choix des 2 numéros WhatsApp du bureau.
- L’écran d’accueil remplit toute la hauteur de la fenêtre (`calc(100vh - 68px)`) : les **cartes blanches d’accès rapide** (Parcours, Logement, Être accompagné, Bureau, Publications, Galerie) ne débordent plus sur le hero, elles commencent juste en dessous au premier défilement.
- Mobile-first, gratuit, sans dépendance externe.

# Publier sur le site REBT

**Adresse prévue une fois en ligne : `https://rebt-thies.github.io/rebt/`** (organisation `REBT-Thies`, dépôt `rebt`, GitHub Pages sur `main` / racine).

Il y a **deux façons** de publier :

## 1. Depuis le site, avec mot de passe (Président / SG / Président commission social)
Ouvre **`bureau-publier.html`** (bouton « Espace Bureau 🔒 · Publier » dans la section Publications, ou lien « Espace Bureau 🔒 » en bas du site) :

1. Choisis ton rôle :
   - **Président** — Alioune Badara Boye
   - **Secrétaire général** — Hawlatou Ba
   - **Président commission social** — Ousmane Gueye
2. Entre ton mot de passe.
3. Remplis le formulaire (titre, catégorie, date, résumé, texte complet, photo, lien) et clique sur **« Publier »**.
4. Tu peux aussi **modifier** ou **supprimer** tes publications dans la liste.

> ⚠️ **Important (site statique)** : les publications ajoutées depuis le navigateur sont enregistrées **sur cet appareil** (`localStorage`). Pour qu’elles apparaissent pour **tout le monde** sur le site en ligne, clique sur **« Exporter pour mise en ligne »** : un fichier `publications_REBT.js` se télécharge. Envoie-le à l’administrateur du site (ou colle son contenu à la place de `publications: [...]` dans `contenu.js`, puis mets à jour le site sur GitHub Pages).
>
> *Pour une publication instantanée et partagée entre les 3 responsables sans étape d’export, il faut un vrai espace d’administration avec serveur / CMS (à mettre en place séparément).*

## Mot de passe commun aux 3 responsables
**`Rebt2027`** (la connexion ignore les majuscules et les espaces en trop : `rebt2027` ou `REBT2027` fonctionnent aussi).

| Rôle | Mot de passe |
|---|---|
| Président (Alioune Badara Boye) | `Rebt2027` |
| Secrétaire général (Hawlatou Ba) | `Rebt2027` |
| Président commission social (Ousmane Gueye) | `Rebt2027` |

Le mot de passe n’est **pas en clair** dans les fichiers : seul le hash `SHA-256(sel + mot de passe)` figure dans `contenu.js` (`comptesBureau`).

### Changer un mot de passe
1. Choisis un nouveau mot de passe.
2. Calcule le hash : dans un terminal Python :
   ```bash
   python -c "import hashlib; print(hashlib.sha256(('SEL' + 'NOUVEAU_MOT_DE_PASSE').encode()).hexdigest())"
   ```
   en remplaçant `SEL` par le `sel` du compte dans `contenu.js` (ex. `REBT-2026-PRESIDENT`) et `NOUVEAU_MOT_DE_PASSE` par le mot de passe choisi **en minuscules** (la connexion normalise en minuscules). À faire pour les 3 comptes si tu gardes un mot de passe commun.
3. Remplace le `hash` du compte dans `contenu.js` par le résultat, enregistre et recharge avec `Ctrl + F5`.

## 2. Méthode directe dans le code (administrateur)
Dans `contenu.js`, liste `publications: [ ... ]`, copie un bloc et remplis :

```js
{
  titre: "Titre de ton annonce",
  categorie: "Annonce",        // Accueil, Annonce, Activité ou Ressource
  date: "15 septembre 2026",   // laisse "" si non précisée
  extrait: "Une ou deux phrases visibles sur la carte.",
  texte: "Texte complet.\n\nSépare les paragraphes par une ligne vide.",
  image: "images/ma_photo.jpg", // facultatif
  lien: "#parcours",            // facultatif
  lienTexte: "Demander l’accueil"
}
```

Les photos se déposent dans `site_rebt\images\`.

## 3. Boîte à avis anonymes (section « Avis anonymes »)
Les étudiants peuvent donner leur avis sur **le REBT**, **l’accueil à Thiès**, **les appartements / logement**, **les activités** ou **autre chose**, avec une note facultative de 1 à 5 étoiles. **Aucun nom, aucun numéro, aucune inscription** n’est demandé.

### Mode local (par défaut, sans configuration)
Tant que `avisEndpoint` est vide dans `contenu.js`, les avis sont enregistrés **uniquement sur l’appareil** de l’étudiant (`localStorage`). L’étudiant peut :
- cliquer sur **« Exporter les avis (.txt) »** pour transmettre le fichier au bureau ;
- ou cliquer sur **« Envoyer via WhatsApp »** (⚠️ WhatsApp affiche son numéro : ce n’est plus anonyme, c’est indiqué sur le formulaire).

### Mode en ligne anonyme (recommandé pour une vraie collecte partagée)
1. Crée un formulaire récepteur **sans demander d’identité**, par exemple sur **Formspree** (gratuit jusqu’à 50 avis/mois) :
   - va sur `https://formspree.io`, crée un formulaire avec l’email du bureau (`rebt.contact@gmail.com`) ;
   - récupère l’URL donnée, de la forme `https://formspree.io/f/abcdefgh` ;
   - confirme l’email une première fois si Formspree le demande.
2. Dans `contenu.js`, remplace :
   ```js
   avisEndpoint: "",
   ```
   par :
   ```js
   avisEndpoint: "https://formspree.io/f/abcdefgh",
   ```
3. Enregistre, puis mets à jour le site sur GitHub Pages.

Dès lors, chaque avis est envoyé **directement dans la boîte mail du bureau**, sans nom ni numéro (le site n’enregistre aucune donnée personnelle). Le bouton WhatsApp reste disponible pour ceux qui acceptent d’être identifiés.

> 💡 Alternative : n’importe quel service qui accepte un `POST` en JSON (`Content-Type: application/json`, `Accept: application/json`) fonctionne (Web3Forms, formulaire PHP/Node sur ton serveur, etc.). Le format envoyé est :
> `{ "categorie": "...", "note": 0, "message": "...", "anonyme": true, "date": "30/12/2026" }`.

## 4. Assistant IA (bouton « ✦ Assistant IA »)
Par défaut, l’assistant fonctionne **sans clé ni abonnement** : il répond à partir des informations réelles de `contenu.js` (accueil, transport, logement, bureau, galerie, avis, ressources…). Quand tu modifies `contenu.js`, ses réponses suivent automatiquement.

### Brancher un vrai modèle génératif (optionnel)
1. Mets en place un **proxy sécurisé** (Cloudflare Worker, petit script PHP/Node sur ton serveur) qui garde ta clé API côté serveur et appelle Gemini / Claude / OpenAI.
2. Le proxy reçoit en `POST` : `{ "question": "...", "association": "REBT", "langue": "fr" }` et répond en JSON : `{ "reponse": "..." }`.
3. Dans `contenu.js`, renseigne :
   ```js
   assistantIA: {
     nom: "Assistant REBT",
     endpoint: "https://ton-proxy.workers.dev/rebt-ai"
   },
   ```
4. En cas d’indisponibilité du proxy, l’assistant bascule automatiquement sur son mode intégré.

> ⚠️ **Ne mets jamais une clé API dans `contenu.js`** : ce fichier est public, tout le monde pourrait la lire et l’utiliser à tes frais.

## Besoin d’aide ?
Envoie simplement ton texte (et ta photo) au bureau ou à l’administrateur du site : il sera ajouté et publié en ligne pour tout le monde.

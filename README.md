# Smart Notes — Mini-projet 2 : Carnet de notes intelligent

Application mobile React Native (Expo) de prise de notes, sur 3 écrans : liste, détail et édition.
Les notes sont enregistrées sur le téléphone et peuvent être recherchées par titre, contenu ou tag.
Une IA (**Gemini**, ou un **mode mock** sans clé) propose de **résumer**, **corriger** ou **étiqueter** une note : l'utilisateur accepte ou refuse chaque proposition.

## Captures d'écran

| Liste des notes | Recherche d'une note | Édition |
|---|---|---|
| ![Liste des notes avec leurs tags](docs/screenshots/list.png) | ![Détail d'une recherche](docs/screenshots/recherche.png) | ![Écran d'édition d'une note](docs/screenshots/edit.png) |

| Résumer une note | Correction d'orthographe | Ajout de tags |
|---|---|---|
| ![Suggestion de résumé](docs/screenshots/resume.png) | ![Suggestion de correction d'orthographe](docs/screenshots/correcteur.png) | ![Suggestion d'ajout de tags](docs/screenshots/tags.png) |

## Installation et lancement

### Prérequis

- **Node.js** en version LTS (testé avec Node 24) et **npm**
- L'application **Expo Go** sur un téléphone Android ou iOS, ou un navigateur web
- *(Facultatif)* une clé d'API Gemini, à créer gratuitement sur [Google AI Studio](https://aistudio.google.com)

### Étapes

```bash
git clone https://github.com/GeraldineRouy/react-native-project2-smart-notes.git
cd react-native-project2-smart-notes
npm install
cp .env.example .env
npx expo start
```

Le fichier `.env.example` active le **mode mock** par défaut (`EXPO_PUBLIC_USE_MOCK=true`) : l'application fonctionne tout de suite, **sans clé d'API**.

Ensuite :
- **sur téléphone** : scanner le QR code affiché dans le terminal avec Expo Go ;
- **dans le navigateur** : appuyer sur `w` dans le terminal.

> ⚠️ **Réseau :** certains Wi-Fi (école, entreprise) empêchent le téléphone de joindre l'ordinateur, et Expo Go affiche alors « Something went wrong ». Dans ce cas, connecter l'ordinateur au partage de connexion du téléphone, ou lancer `npx expo start --tunnel`.

### Variables d'environnement

| Variable | Rôle | Valeur par défaut |
|---|---|---|
| `EXPO_PUBLIC_AI_API_KEY` | clé d'API Gemini | *(vide)* |
| `EXPO_PUBLIC_AI_MODEL` | modèle Gemini utilisé | `gemini-3.5-flash-lite` |
| `EXPO_PUBLIC_USE_MOCK` | `true` = réponses simulées, `false` = vraie IA | `true` |

⚠️ Le fichier `.env` n'est lu **qu'au démarrage** : après une modification, arrêter Expo (`Ctrl+C`) et relancer `npx expo start`.

## Utilisation

1. **« + Nouvelle note »** : saisir un titre et/ou un contenu, puis « Enregistrer ».
2. Toucher une note pour ouvrir son **détail**.
3. Dans la section **« Assistant IA »**, choisir **✨ Résumer**, **✨ Corriger** ou **✨ Tags**.
4. Une carte présente la proposition : **« Accepter »** modifie la note, **« Refuser »** ne change rien.

| Action acceptée | Effet sur la note |
|---|---|
| Résumer | le résumé est ajouté au **début** du contenu |
| Corriger | le contenu est **remplacé** par la version corrigée (le titre n'est pas modifié) |
| Tags | les tags de la note sont **remplacés** par ceux proposés |

## Mode mock

Avec `EXPO_PUBLIC_USE_MOCK=true`, les appels à Gemini sont remplacés par des **réponses simulées**, construites à partir du texte de la note (`src/services/mockAi.ts`) :

- un délai de 1,2 seconde simule le temps de réponse ;
- **Résumer** reprend la première phrase, précédée de « (Résumé simulé) » ;
- **Corriger** ne corrige que la typographie (espaces en double, espace avant une virgule ou un point, majuscule en début de phrase) : **pas l'orthographe** ;
- **Tags** renvoie un tableau JSON, comme la vraie API, pour passer par la même validation ;
- **pour tester les erreurs**, mettre le mot **`error`** dans la note, puis lancer une action IA : le premier essai échoue et affiche le bandeau d'erreur, puis **« Réessayer »** réussit. (« Corriger » ne lit que le contenu : le mot doit donc être dans le contenu pour cette action.)

Le reste de l'application est identique : seule la source de la réponse change (`src/services/ai.ts`).

**Pour utiliser la vraie IA :** renseigner `EXPO_PUBLIC_AI_API_KEY` dans `.env`, passer `EXPO_PUBLIC_USE_MOCK=false`, puis relancer Expo.

## Fournisseur et modèle d'IA

**Gemini**, modèle `gemini-3.5-flash-lite`, de Google, le même que pour le mini-projet 1. Pourquoi ce choix :

- **gratuit** : le modèle est disponible dans l'offre gratuite de Google AI Studio ;
- **sortie JSON** : l'API accepte `responseMimeType: "application/json"`, utilisé pour obtenir les tags sous forme de tableau JSON ;
- **simple à appeler** : une API REST, appelée directement avec `fetch`, sans SDK ;
- **stable** : le modèle porte le badge « Stable » dans la documentation.

## Fonctionnalités

### Checklist fonctionnelle

- [x] Liste des notes (titre, extrait, date, tags), triée de la plus récemment modifiée à la plus ancienne
- [x] Création, modification et suppression d'une note, avec confirmation avant suppression
- [x] Navigation entre 3 écrans : liste, détail, édition (Expo Router)
- [x] Persistance locale avec `AsyncStorage` : les notes restent après la fermeture de l'application
- [x] 3 actions IA : résumer, corriger l'orthographe, proposer des tags
- [x] Le résultat de l'IA est **proposé** (accepter / refuser), jamais appliqué sans validation
- [x] Chargement (roue sur le bouton de l'action) et erreurs (bandeau + « Réessayer ») gérés pour chaque action IA
- [x] Recherche dans le titre, le contenu et les tags, sans tenir compte des majuscules ni des accents
- [x] Mode mock fonctionnel, avec un cas d'erreur déclenchable

### Checklist qualité

- [x] Séparation claire : `screens/`, `components/`, `services/` (IA + stockage), `types/`, `utils/`
- [x] Prompts centralisés dans un seul fichier : `src/services/prompts.ts`
- [x] Cas limites gérés :
  - note vide : impossible à enregistrer, et actions IA désactivées avec une explication ;
  - texte très long : seuls les 6 000 premiers caractères sont envoyés à l'IA, avec un avertissement ;
  - réponse IA vide, bloquée ou mal formée : message d'erreur clair ;
  - aucune modification proposée (pas de faute trouvée) : « Aucune modification à appliquer » ;
  - données enregistrées abîmées : les notes invalides sont ignorées au chargement, sans plantage.
- [x] 6 captures d'écran dans le README

### Bonus

- [x] Tags demandés en **JSON structuré** et **validés** avant utilisation (`src/utils/parseTags.ts`)
- [ ] Mode sombre
- [ ] Tests unitaires sur les fonctions utilitaires (Jest)

## Organisation du code

```
src/
├── app/                      # routes Expo Router : chaque fichier renvoie vers un écran
│   ├── _layout.tsx           # racine : SafeAreaProvider + NotesProvider + navigation
│   ├── index.tsx             # /                 → NotesListScreen
│   └── notes/
│       ├── [id].tsx          # /notes/:id        → NoteDetailScreen
│       └── edit.tsx          # /notes/edit?id=…  → NoteEditScreen (création ou modification)
├── screens/                  # le contenu des 3 écrans
├── components/               # NoteCard, SearchBar, TagList, AiActions, AiSuggestionCard, ErrorBanner, PrimaryButton
├── context/
│   └── NotesContext.tsx      # notes partagées entre les écrans + chargement et sauvegarde
├── hooks/
│   └── useNoteAi.ts          # chargement, erreur, suggestion et « Réessayer » des actions IA
├── services/
│   ├── storage.ts            # lecture / écriture des notes avec AsyncStorage
│   ├── prompts.ts            # tous les prompts envoyés à l'IA
│   ├── noteAi.ts             # prépare chaque action IA (prompt, troncature, validation)
│   ├── ai.ts                 # point d'entrée unique : mock ou Gemini
│   ├── gemini.ts             # appel REST à Gemini + gestion des erreurs
│   └── mockAi.ts             # réponses simulées
├── types/                    # Note, NoteInput, AiAction, AiSuggestion
├── utils/                    # createId, formatDate, confirm, filterNotes, parseTags
└── constants/
    └── colors.ts             # palette de couleurs
```

## Limites connues

- **Clé d'API embarquée dans l'application :** les variables `EXPO_PUBLIC_*` sont incluses dans le bundle. C'est acceptable pour un exercice, mais en production, la clé devrait rester sur un serveur intermédiaire (proxy).
- **Stockage local uniquement :** les notes ne sont ni synchronisées ni sauvegardées ailleurs que sur le téléphone. Désinstaller l'application les efface.
- **Pas d'annulation :** une proposition acceptée remplace le contenu ou les tags, sans bouton « Annuler ». Il faut la corriger à la main.
- **Notes très longues :** au-delà de 6 000 caractères, l'IA ne voit que le début de la note.
- **Mode mock limité :** il ne corrige pas l'orthographe, et ses résumés et tags sont très simplistes.
- **Fiabilité du modèle :** l'IA peut se tromper, mal résumer ou proposer des tags peu pertinents : c'est pour cela que chaque proposition doit être validée.
- **Données et offre gratuite :** sur l'offre gratuite, Google peut utiliser les textes envoyés pour améliorer ses produits. Il ne faut donc pas envoyer de notes contenant des informations personnelles.
- **Réseau :** voir la remarque sur les Wi-Fi d'école dans la partie Installation.

## Utilisation de l'IA pour développer

Voir [AI_LOG.md](AI_LOG.md).

## Autrice

**Géraldine Rouy** — Master 1 Architecture des logiciels, ESGI — module React Native.

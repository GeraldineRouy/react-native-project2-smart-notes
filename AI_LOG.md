# AI_LOG — Utilisation de l'IA pour développer ce projet

## 1. Outils d'IA utilisés

- **Claude Code** (modèle Claude Opus 5.5, d'Anthropic), utilisé dans le terminal, avec mon skill « accompagnement » :
  - pour ce projet, l'IA a écrit le code des fonctionnalités, me l'a expliqué, puis m'a posé des questions de compréhension avant chaque commit ;
  - quand une notion me restait floue (le state, les hooks), je lui ai demandé de me la réexpliquer autrement.
- **Gemini** (`gemini-3.5-flash-lite`, de Google) : c'est le modèle utilisé **par l'application**, pas pour coder.

---

## 2. Trois prompts significatifs

### 1. Demander une explication plutôt que du code

De nouveaux concepts propres à React Native étaient très importants à comprendre, notamment le State et les Hooks.

   > « Je crois que je n'arrive pas à comprendre cette histoire de state... »

   Puis :

   > « Ok c'est un peu plus clair, maintenant c'est le concept de hook qui reste un peu trop flou pour moi. »

   *Pourquoi il est important :* Tout comme lors du premier projet, je n'ai aucune pratique de React Native (ou même React). J'ai dernièrement pratiqué Node.js et Angular qui n'ont pas la même façon de faire de la programmation réactive.

### 2. Signaler un comportement inattendu pendant les tests

   > « Je sais pas si c'est voulu par le mode mock mais l'option "corriger" ne corrige pas les fautes (la suggestion corrigée est exactement la même phrase avec les mêmes fautes). »

   *Pourquoi il est important :* La correction du mode mock ne corrigeait que les doubles espaces et les espaces en trop avant une ponctuation, et ajoutait les majuscules en début de phrase. Comme ça ne se voyait pas dans mon test manuel, j'ai préféré vérifier avec Claude si ce n'était pas un problème venant du code ou d'une mauvaise configuration.

### 3. Corriger une erreur de configuration Git

   > « Au lieu de pousser avec GeraldineRouy, j'ai poussé avec GeraldineFromVates. Le plus simple serait pas carrément de supprimer le repo sur GitHub, configurer mon repo local correctement, puis tout repousser avec le bon user ? »

   *Pourquoi il est important :* J'utilise le laptop fourni par mon entreprise qui accueille mon alternance. Il peut m'arriver d'oublier de paramétrer correctement mon compte github lorsque je démarre un nouveau projet pour l'école et malheureusement d'utiliser mon compte Vates. Je m'en suis rendue compte à temps et j'ai pu corriger sans problème et sans même effacer mon repo github mais avec un `git push --force-with-lease`.

---

## 3. Erreurs ou limites de l'IA repérées et corrigées

### 1. Identité Git oubliée à la création du projet

   L'IA a créé le projet sans configurer mon identité Git **locale**, contrairement au projet 1. Les commits ont donc pris l'e-mail de mon poste de travail, et GitHub les a attribués à mon compte professionnel.

   *Correction :* configuration locale (`git config user.name` / `user.email`), réécriture des 4 commits avec `git rebase --root --exec "git commit --amend --no-edit --reset-author"`, puis `git push --force-with-lease`.

### 2. Commande Git erronée

   L'IA avait déjà supprimé le fichier `LICENSE` avec `git rm`, puis m'a donné une commande `git add ... LICENSE`. Git a répondu `fatal : le chemin 'LICENSE' ne correspond à aucun fichier`, et rien n'a été ajouté.

   *Correction :* relancer la commande sans `LICENSE`, la suppression étant déjà prête pour le commit.

### 3. Limite du mode mock

   Le mock de « Corriger » ne corrige que la typographie, pas l'orthographe. Sans explication, on peut croire que la fonctionnalité est cassée.

   *Correction :* la limite est maintenant décrite dans le README (parties « Mode mock » et « Limites connues »), et la vraie correction a été vérifiée avec Gemini.

---

## 4. Ce que j'ai appris

De manière générale, j'ai trouvé ce projet plus intéressant et plus riche en apprentissage que le précédent. Les concepts que j'ai découverts m'ont montré une autre façon de développer du code en TypeScript et intégrer de l'IA dans une application m'a bien plu et donné envie d'aller plus loin.

- **Le state** : un composant React est une fonction rappelée à chaque rendu ; useState garde la valeur chez React, et set… déclenche un nouveau rendu.
- **Les hooks** : des fonctions « use… » qui donnent des capacités au composant (mémoire, cycle de vie, accès au Context, à l'URL), toujours appelées en haut du composant et dans le même ordre.
- **Le Context React** : à ne pas confondre avec le contexte d'un LLM ! C'est un mécanisme de React pour partager des données (ici, les notes) entre plusieurs écrans, comme un service Angular providedIn: 'root'.
- **Les routes dynamiques d'Expo Router** : notes/[id].tsx, comme path: 'notes/:id' en Angular.
- La persistance avec **AsyncStorage** (JSON.stringify / JSON.parse), et la condition de course/**race condition** évitée grâce au garde-fou isLoaded.
- Ne jamais faire confiance à une réponse d'IA : **valider le JSON avant de l'utiliser** (parseTags).
- Demander à l'IA de proposer plutôt que d'écraser : **c'est à l'utilisateur de décider**.


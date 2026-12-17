# CAP Élec

Révisions du CAP Électricien (partie professionnelle), sur téléphone et PC.

## Fonctions
- **Quiz du jour** : 10 questions, environ 5 minutes. D'abord les questions à revoir, puis des nouvelles (thèmes mélangés).
- **Répétition espacée** (boîtes de Leitner) : une bonne réponse repousse la question à 1, 3, 7, 14 puis 30 jours ; une erreur la fait revenir le lendemain. Une question est **maîtrisée** à partir de la 3e boîte.
- **Fiches** : l'essentiel de chaque thème.
- **Renvoi vers les cours** : 312 questions, dont 182 tirées des 45 PDF de la formation (dossier Drive « CAP éléctricien »). Après une réponse ratée, ou sous « Pourquoi ? », l'appli affiche l'explication détaillée et la page à relire (« PDF n° 25, page 8 ») avec un lien vers le dossier des cours.
- **Tableau** : la progression affichée comme un tableau électrique. Un module par thème, qui « s'enclenche » à 80 % de questions maîtrisées. Toucher un module lance un entraînement sur ce thème.
- **Signaler une erreur** sur une question : enregistré dans Firestore (`cap/signalements`), repris par le point du matin pour que Jarvis corrige.
- Date d'examen (compte à rebours), série de jours de révision.
- Marche hors-ligne, installable (PWA).

## Fichiers
| Fichier | Rôle |
|---|---|
| `questions.js` | La banque de questions d'origine (130), les thèmes, et la fusion avec `formation.js` |
| `formation.js` | Les 182 questions tirées des cours (explication courte, explication détaillée, n° de PDF et page), les titres des 45 PDF, et `SOURCES` qui relie les anciennes questions à leur cours |
| `details.js` | Les explications détaillées des 130 questions d'origine |
| `fiches.js` | Les fiches mémo |
| `app.js` | L'interface et la logique de révision |
| `donnees.js` | Firebase, avec copie locale (et mode démo) |
| `firestore.rules` | Bloc de règles à ajouter dans la console Firebase |
| `sw.js`, `manifest.webmanifest`, `icones/` | PWA |

## Données (Firestore)
- `cap/progression` : `q.{id}` = `{ b: boîte, p: prochaine révision, v: vues, j: justes, d: dernière fois }`, `jours.{AAAA-MM-JJ}` = `{ n, ok }`, `examen`, `total`.
- `cap/signalements` : `liste` des erreurs signalées.

Si Firebase refuse l'accès (règle `cap` pas encore ajoutée), l'appli garde la progression sur l'appareil et l'envoie dès que l'accès est ouvert.

## Ajouter ou corriger des questions
Dans `questions.js` ou `formation.js` : ne jamais changer un id (la progression y est rattachée). Après modification, augmenter `VERSION` dans `sw.js` et le `?v=` dans `index.html`.

## Tester en local
`python .claude/serveur_dev.py 5177 applis/cap` puis http://localhost:5177/?demo (mode démo, données locales).

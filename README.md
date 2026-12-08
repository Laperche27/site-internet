# Cap Conseil

Site statique de préparation aux entretiens du Big Four et des cabinets de transformation. Il propose un parcours de fit, une bibliothèque de cases originaux, du calcul mental et un planning de préparation. Le profil, les réponses, les notes et les scores restent dans le navigateur. L’export JSON permet de les transférer vers un autre navigateur.

## Lancer le site

Utilisez Node.js 24 et npm. Depuis la racine du dépôt :

```bash
npm install
npm run dev
```

Ouvrez l’adresse affichée par Vite, généralement `http://localhost:5173/site-internet/`. Les liens directs passent par le fragment d’URL, par exemple `/site-internet/#/cases/transfo-rh-sirh`.

```bash
npm run lint
npm test
npm run build
npm run preview
```

`npm ci` installe les versions du fichier de verrouillage. `npm run preview` sert le contenu de production de `dist/`.

## Structure

| Emplacement | Rôle |
| --- | --- |
| `src/data/` | Questions de fit, cases, frameworks, fiches cabinets et planning |
| `src/data/types.ts` | Types des fiches de contenu |
| `src/pages/` | Écrans React |
| `src/components/` | Navigation, composants communs et état de progression |
| `src/lib/storage.ts` | Validation JSON et accès à localStorage |
| `src/lib/` | Générateur de calcul, filtres, agrégats de progression et tests unitaires |
| `src/styles.css` | Mise en page responsive, thèmes et états de focus |
| `.github/workflows/deploy.yml` | Compilation, vérifications et publication GitHub Pages |

## Ajouter une question de fit

Dans `src/data/fit.ts`, ajoutez une entrée à `fitQuestions` avec un `id` unique, une compétence `skill` et le texte `prompt`. Le champ `example` est facultatif. Pour un modèle rédigé, montrez une responsabilité personnelle, une action observable et un résultat. La bibliothèque et le tirage aléatoire utilisent le même fichier.

## Ajouter un case

1. Dans `src/data/cases/`, ouvrez `digital.ts`, `operations.ts` ou `sectors.ts` et dupliquez une entrée existante.
2. Choisissez un `id` unique et stable, en minuscules avec des tirets. Renseignez le titre, le type de cabinet, le thème, la difficulté (1, 2 ou 3) et la durée en minutes.
3. Rédigez l’énoncé, les questions de clarification et la structure. Ajoutez les données sous forme de paires `{ label, valeur }`, puis expliquez le calcul, la recommandation, les pièges et les critères d’évaluation. Vérifiez que le calcul découle des données et que la recommandation répond à la décision du client.
4. Ouvrez `/#/cases` depuis l’URL Vite et sélectionnez votre fiche. Vérifiez l’ordre des révélations et lancez `npm test`.

Le case et son thème apparaissent dans la bibliothèque à partir des données. Si vous créez un fichier de contenu, importez et ajoutez son tableau dans `src/data/cases/index.ts`. Un changement d’identifiant empêche de retrouver la progression précédemment enregistrée pour cette fiche.

## Vérifier le parcours à la main

- **Premier lancement** — ouvrez une fenêtre privée, cliquez sur « Commencer ma préparation » et rédigez un pitch. Vérifiez le compteur de mots et le toast de sauvegarde.
- **Reprise** — renseignez une partie du profil, puis ouvrez le case SIRH. Démarrez le chrono, tapez des notes et révélez les sections jusqu’aux données. Rechargez la page pour retrouver l’état, puis attribuez une note et terminez le case. Consultez le tableau de bord.
- **Retour de réussite** — terminez une série de calcul et cochez les sept jours d’une semaine. Vérifiez le score de la série et le retour « Objectif de la semaine atteint ».
- **Erreur** — exportez votre progression depuis Mon profil. Importez un fichier contenant uniquement `{` et vérifiez que les données restent présentes. Dans un profil de navigateur de test, remplacez la valeur de `cap-conseil.progress.v1` par `{` dans l’inspecteur du stockage puis rechargez pour vérifier le bandeau. Réimportez ensuite le JSON valide. Visitez `/#/page-inconnue` pour voir la page 404.
- **Clavier et mobile** — ouvrez le menu, parcourez les champs avec Tab et changez de thème. Vérifiez que les commandes restent lisibles sur un écran étroit.

## Déployer sur GitHub Pages

Dans les paramètres du dépôt, ouvrez **Pages** et sélectionnez **GitHub Actions** comme source. Une fois les changements sur `main`, le workflow publie `dist/` après le lint, les tests et la compilation. Il peut aussi être déclenché manuellement depuis l’onglet **Actions**. La base Vite est `/site-internet/` et le routeur utilise le hash afin que les liens directs fonctionnent avec un hébergement statique.

## Crédits

La photo architecturale de l’accueil a été générée pour le site. La police Inter est servie localement sous licence SIL Open Font License. [Licence Inter](src/assets/Inter-OFL.txt)

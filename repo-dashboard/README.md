# RepoScan - Tableau de bord de repositories

## 1. Compréhension du sujet

Le sujet demande une application Next.js uniquement front-end, sans back-end, permettant de consulter des repositories de code et les fichiers associes. L'objectif principal est de proposer une interface claire, responsive et exploitable a partir de donnees simulees localement.

L'application doit permettre de voir une liste de repositories, d'ouvrir le detail d'un repository, de consulter les fichiers, de lire leurs metadonnees et d'identifier rapidement les elements critiques ou sensibles.

## 2. Choix techniques

- Next.js avec App Router pour structurer les pages.
- React pour composer l'interface avec des composants reutilisables.
- TypeScript pour typer les repositories, fichiers, niveaux de criticite et fonctions de calcul.
- Tailwind CSS pour produire rapidement une interface responsive et homogene.
- Donnees locales TypeScript dans `data/repositories.ts`, sans appel API ni serveur back-end.

## 3. Architecture du projet Next.js

```text
app/
  layout.tsx
  page.tsx
  repositories/[slug]/page.tsx
components/
  CriticalityBadge.tsx
  FileExplorer.tsx
  FileRow.tsx
  FileTable.tsx
  FilterBar.tsx
  RepoCard.tsx
  SearchBar.tsx
  StatsSummary.tsx
data/
  repositories.ts
lib/
  risk.ts
types/
  index.ts
```

La page d'accueil affiche les repositories. La page dynamique `repositories/[slug]` affiche le detail d'un repository selectionne.

## 4. Structure des données simulées

Les donnees sont definies dans `data/repositories.ts`. Chaque repository contient :

- un identifiant, un slug, un nom et une description ;
- un owner, une visibilite, une branche principale et des dates ;
- une liste de fichiers.

Chaque fichier contient :

- nom ;
- chemin ;
- langage ;
- type ;
- taille ;
- nombre de lignes ;
- criticite ;
- indicateur sensible ;
- date de derniere modification.

## 5. Pages et composants développés

Pages :

- `app/page.tsx` : liste des repositories avec indicateurs globaux.
- `app/repositories/[slug]/page.tsx` : detail d'un repository, synthese et explorateur de fichiers.

Composants :

- `RepoCard` : carte de repository.
- `CriticalityBadge` : badge visuel de criticite.
- `StatsSummary` : vue synthetique d'un repository.
- `FileExplorer` : zone de recherche et filtres.
- `SearchBar` et `FilterBar` : controles reutilisables.
- `FileTable` et `FileRow` : affichage des fichiers.

## 6. Navigation et expérience utilisateur

La navigation est volontairement simple :

- la page d'accueil liste les repositories ;
- un clic sur une carte ouvre le detail ;
- un lien permet de revenir a la liste ;
- les informations importantes sont visibles en haut de chaque page ;
- les fichiers critiques ou eleves sont mis en avant dans la table.

L'interface est lisible sur desktop et mobile grace a une grille responsive et a une table avec defilement horizontal lorsque l'ecran est trop etroit.

## 7. Recherche, filtres et affichage des criticités

La recherche permet de filtrer les fichiers par nom ou par chemin. Deux filtres complementaires permettent de limiter l'affichage par langage et par niveau de criticite.

Les niveaux disponibles sont :

- Faible ;
- Moderee ;
- Elevee ;
- Critique.

Les fichiers en criticite `critical` ou `high` sont visuellement mis en avant afin d'etre reperes rapidement.

## 8. Responsive design et qualité visuelle

Le design utilise Tailwind CSS avec :

- une grille responsive pour les repositories ;
- des cartes sobres ;
- des badges de couleur pour la criticite ;
- des espacements reguliers ;
- une table lisible avec defilement horizontal sur petit ecran ;
- une hierarchie claire entre titre, synthese, filtres et resultats.

## 9. Vidéo de démonstration

La video de demonstration doit etre ajoutee au rendu final sous forme de fichier ou de lien. Duree recommandee : 3 a 5 minutes.

Plan conseille pour la video :

1. Montrer le lancement avec `npm run dev`.
2. Ouvrir `http://localhost:3000`.
3. Presenter la liste des repositories.
4. Cliquer sur un repository.
5. Montrer la vue synthetique : fichiers, langages, fichiers sensibles, risque global.
6. Utiliser la recherche par nom ou chemin.
7. Utiliser les filtres langage et criticite.
8. Montrer les fichiers critiques mis en avant.
9. Expliquer rapidement les choix techniques : Next.js, TypeScript, Tailwind CSS et donnees locales.

Note : l'absence de video rend le rendu incomplet. Elle doit donc etre fournie avec le projet avant envoi.

## 10. Documentation d’installation et d’utilisation

Installer les dependances :

```bash
npm install
```

Lancer le serveur de developpement :

```bash
npm run dev
```

Ouvrir l'application :

```text
http://localhost:3000
```

Verifier la compilation de production :

```bash
npm run build
```

Lancer les controles de lint :

```bash
npm run lint
```

## 11. Difficultés rencontrées

Les principales difficultes etaient de garder une structure simple sans back-end, de rendre les donnees simulees suffisamment representatives, et de proposer une mise en evidence claire des fichiers critiques sans surcharger l'interface.

Une autre difficulte a ete d'assurer la coherence entre les composants, les types TypeScript et les niveaux de criticite utilises dans les donnees.

## 12. Ce que j’ai fait avec l’aide de l’IA

L'IA a aide a structurer le projet, corriger les incoherences TypeScript, organiser les composants, ameliorer la lisibilite de l'interface et preparer cette documentation.

Elle a aussi servi d'assistance pour identifier les points obligatoires du challenge : navigation, filtres, donnees simulees, criticite, documentation et preparation de la video.

## 13. Ce qui relève de mon travail personnel

Mon travail personnel consiste a comprendre le besoin fonctionnel, valider les choix d'interface, verifier que l'application correspond au sujet, tester le projet localement, enregistrer la video de demonstration et expliquer les choix techniques dans le rendu final.

J'ai garde la responsabilite de relire, modifier et valider le code produit afin qu'il corresponde aux consignes du challenge.

## 14. Conclusion et pistes d’amélioration

Le projet fournit une base front-end fonctionnelle pour visualiser des repositories et identifier les fichiers sensibles ou critiques. Il respecte la contrainte principale : aucune API reelle et aucun back-end.

Pistes d'amelioration possibles :

- ajouter un tri par taille, criticite ou date ;
- ajouter des graphiques de repartition par langage ;
- ajouter une simulation d'historique de risque ;
- ajouter plus de donnees simulees ;
- enrichir les tests automatises.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.


# Boutique React

Mini-boutique e-commerce développée avec React et TypeScript (Atelier 2), permettant de parcourir un catalogue, filtrer les produits et gérer un panier d'achat.

## Installation et lancement

```bash
npm install
npm run dev
```

## Comparaison entre l'Atelier 1 et l'Atelier 2

1. **Combien de fois écriviez-vous `afficherPanier()` ou `afficherCatalogue()` dans l'atelier 1 ? Et dans l'atelier 2 ?**
   * **Atelier 1 :** Il fallait les appeler manuellement à chaque événement (au chargement initial, à chaque clic sur "Ajouter", à chaque clic sur "Retirer", à chaque frappe dans la recherche et à chaque changement de catégorie).
   * **Atelier 2 :** **0 fois.** Avec React, on ne met plus à jour le DOM manuellement : dès qu'un état (`useState`) change, React recalcule et réaffiche automatiquement les composants concernés.

2. **Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?**
   * Les fichiers `types.ts`, `catalogue.ts`, `outils.ts` et `panier.ts` (ainsi que le style CSS) sont identiques.
   * **Pourquoi :** Ce sont des fichiers en TypeScript pur qui contiennent uniquement les structures de données et la logique métier (les calculs), sans aucune manipulation directe du DOM (`document.createElement`, etc.). Ils sont donc indépendants de l'outil d'affichage.

3. **Citez un avantage de React que vous avez ressenti, et une difficulté.**
   * **Avantage :** La mise à jour automatique de l'interface dès qu'un état change et le découpage en composants réutilisables (`Entete`, `CarteProduit`, `Panier`...), qui rend le code beaucoup plus lisible et structuré.
   * **Difficulté :** Comprendre le flux des données et faire remonter les actions des composants enfants vers le parent via des fonctions passées en props (par exemple transmettre `onAjouter` de `App` jusqu'au bouton de `CarteProduit`).
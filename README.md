# Équilibrage des groupes de bureaux (Next.js)

Une petite app Next.js (App Router) qui reprend l'outil de répartition équilibrée :
pour chaque groupe de bureaux, vous entrez un nombre de personnes à ajouter, et
l'app calcule combien ajouter à chaque bureau pour que le groupe devienne aussi
équilibré que possible (toujours par ajout, jamais par retrait).

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:3000

## Structure

- `app/page.js` — la page principale (composant client React avec les 3 groupes)
- `app/lib/balance.js` — la logique de calcul (`waterFill`, données initiales)
- `app/globals.css` — les styles (supporte le mode sombre automatique)
- `app/layout.js` — le layout racine Next.js

## Modifier les données de départ

Les bureaux et capacités de départ sont dans `app/lib/balance.js`, dans
`INITIAL_GROUPS`. Changez les tableaux `values` et le `start` (numéro du premier
bureau) pour chaque groupe.

## Déployer

Le projet est un projet Next.js standard — vous pouvez le déployer sur Vercel,
Netlify, ou tout hébergeur compatible Node.js (`npm run build && npm run start`).

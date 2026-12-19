# Site Minecraft

Site de présentation non officiel de Minecraft, avec une direction artistique sombre, des mondes voxel animés et une interface responsive.

## Fonctionnalités

- Univers isométriques dessinés en Canvas avec parallaxe et particules
- Exploration interactive de l’Overworld, du Nether et de l’End
- Navigation mobile, onglets accessibles au clavier et animations au défilement
- Prise en charge de `prefers-reduced-motion`
- Polices DM Sans et Space Grotesk hébergées localement

## Développement

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

## Déploiement

Le workflow `.github/workflows/pages.yml` vérifie le build sur les pull requests et publie automatiquement `dist/` sur GitHub Pages après chaque push sur `main`.

Site publié : https://mikaj7169.github.io/Site-minecraft-mistral-5-flash/

## Stack

Vite, TypeScript, CSS et Canvas 2D, sans framework ni dépendance runtime.

Minecraft est une marque de Mojang Synergies AB. Ce projet est une expérience indépendante créée par un fan.

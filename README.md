# TimeTravel Agency

Une webapp React + Vite + Tailwind CSS — agence fictive de voyage temporel premium.

## Description

TimeTravel Agency présente trois destinations temporelles exceptionnelles : Paris 1889, le Crétacé (-65 millions d'années) et Florence 1504. Le site intègre un chatbot IA simulé nommé Chronos, un quiz de recommandation personnalisée en 4 questions, et un formulaire de pré-réservation.

## Technologies utilisées

| Technologie | Rôle |
|---|---|
| React 18 | Interface utilisateur |
| Vite | Bundler et serveur de développement |
| Tailwind CSS | Styling et design responsive |
| TypeScript | Typage statique |
| Lucide React | Bibliothèque d'icônes |
| Google Fonts | Cinzel (titres) + Inter (corps) |

## Fonctionnalités

- Header fixe avec navigation smooth scroll et indicateur de section active
- Hero section avec champ d'étoiles animé sur canvas, anneaux lumineux et CTA
- Section présentation avec 3 blocs de valeur (Expérience, IA, Sécurité)
- 3 destinations interactives avec effet hover sur images
- Détail de destination : description immersive, activités, niveau d'aventure (jauge), recommandé pour
- Quiz personnalisé en 4 questions avec barre de progression et destination recommandée
- Chatbot Chronos : widget flottant, réponses simulées par mots-clés, questions rapides
- Formulaire de pré-réservation avec confirmation automatique
- Responsive mobile-first intégral
- Animations au scroll (IntersectionObserver) et hover

## Outils IA utilisés

- IA générative pour la conception, le développement et les textes de l'application

## Prompts utilisés

Prompt principal : création d'une webapp React + Vite + Tailwind CSS d'une agence fictive de voyage temporel premium avec design sombre, accents dorés/violets/néon, 3 destinations, chatbot IA simulé, quiz personnalisé, formulaire de réservation, responsive et animations.

## Instructions d'installation

```bash
# Cloner le projet
git clone <url>
cd timetravel-agency

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build

# Aperçu du build
npm run preview
```

## Déploiement

Compatible Vercel et Netlify :

1. Push le projet sur un dépôt GitHub/GitLab
2. Connecter sur Vercel ou Netlify
3. Build command : `npm run build`
4. Publish directory : `dist`

Aucune variable d'environnement requise — aucun backend.

## Crédits

- Images : [Unsplash](https://unsplash.com)
- Icônes : [Lucide React](https://lucide.dev)
- Typographie : [Google Fonts](https://fonts.google.com) — Cinzel, Inter
- Projet pédagogique réalisé avec l'aide d'outils d'intelligence artificielle.

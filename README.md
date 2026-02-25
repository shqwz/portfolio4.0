# Frontend Developer Portfolio

Modern single-page portfolio built with React (Vite), Tailwind CSS, Framer Motion, and Lucide React. Dark theme with indigo accent and glassmorphism.

## Stack

- React 19 + Vite 7
- Tailwind CSS v4
- Framer Motion (animations, layoutId, useInView)
- Lucide React (icons)

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Download CV

Place your PDF resume in `public/cv.pdf` so the "Download CV" button works.

## Project structure

- `src/components/` — Header, Hero (Typewriter, ParticleBackground), Skills, Projects (ProjectCard, ProjectDetail), Experience, Contact
- `src/data/content.js` — Skills, projects, and experience data (edit to personalize)

## Customization

Edit `src/data/content.js` to update skills, projects, and experience. Update Hero text in `src/components/Hero/Hero.jsx` and Typewriter phrases in `src/components/Hero/Typewriter.jsx`.

<<<<<<< HEAD
# Personal Portfolio

A responsive single-page portfolio built with React, TypeScript, and Vite. It showcases profile information, skills, services, projects, experience, education, and contact details, with animated transitions and light/dark themes.

## Features

- Portfolio sections for the hero, about, skills, services, projects, experience, education, and contact.
- Responsive navigation, a floating social dock, and light/dark themes. The selected theme is saved in browser local storage.
- Motion and GSAP ScrollTrigger entrance/stagger animations that respect the user's reduced-motion preference.
- Lenis smooth scrolling for wheel input and in-page anchor links, disabled for reduced-motion preferences.
- A soft `#5E071C` and violet cursor glow with a smooth trailing effect; the native cursor remains visible, and the glow is disabled for touch and reduced-motion preferences.
- A Kishu AI chat widget that answers using local FAQ data and simple keyword matching. It does not currently call Gemini or another AI service.
- A contact form with client-side validation and a confirmation state. It does not currently send or store submissions on a server.

## Languages and technologies

- **TypeScript and TSX** — application logic, data, and React components.
- **CSS** — global styles and Tailwind CSS utility classes.
- **HTML** — the Vite page template in `index.html`.
- **JSON** — npm, TypeScript, and AI Studio project configuration.
- **React 19** — component-based user interface.
- **Vite 8** — development server and production build.
- **Tailwind CSS 4** — styling, integrated through its Vite plugin.
- **Motion** — interface and scroll animations.
- **GSAP ScrollTrigger** — lightweight section reveals and project-card stagger animations.
- **Lenis** — smooth wheel and anchor scrolling.
- **Lucide React** — icons.
- **Node.js and npm** — development tools and dependency management.

## Color palette

| Role | Color | Hex |
|---|---|---|
| Light background | White | `#FFFFFF` |
| Dark background | Black | `#09090B` |
| Main accent | Maroon | `#5E071C` |
| Accent hover | Deep Burgundy | `#7A0A2A` |
| Accent light | Rose Red | `#BC1A49` |
| Light text | Dark Gray | `#111827` |
| Dark text | White Gray | `#F4F4F5` |
| Dark card | Dark Surface | `#111114` |
| Border | Border Gray | `#26262B` |

## Project structure

```text
.
├── Images/                     # Saved source image files; not loaded directly by the app
├── aistudio-images/             # Backup copies of the four AI Studio temporary images
├── dist/                        # Generated production output (after npm run build)
├── node_modules/                # Installed dependencies (after npm install)
├── public/
│   └── assets/aistudio/         # Public images served as-is; includes the active hero portrait
├── src/
│   ├── assets/images/           # Portfolio and project images used by the app
│   ├── components/              # Page sections and reusable UI components
│   ├── data/
│   │   └── portfolioData.ts     # Portfolio content, FAQ responses, image paths, and social links
│   ├── App.tsx                  # Page composition and theme state
│   ├── index.css                # Global styles and Tailwind import
│   └── main.tsx                 # React application entry point
├── .env.example                 # AI Studio environment-variable example/template
├── .gitignore                   # Files excluded from version control
├── index.html                   # HTML template, page metadata, and font loading
├── metadata.json                # AI Studio app metadata
├── package.json                 # Dependencies and npm scripts
├── package-lock.json            # Locked dependency versions
├── tsconfig.json                # TypeScript compiler settings
└── vite.config.ts               # React/Tailwind plugins and Vite configuration
```

### Main components

`src/components/` contains the portfolio's sections and interface elements:

- `Navbar.tsx` — site navigation and theme toggle.
- `Hero.tsx` — animated opening section and portrait.
- `About.tsx`, `Skills.tsx`, `Services.tsx`, `Projects.tsx`, `Experience.tsx`, and `Education.tsx` — portfolio content sections.
- `Contact.tsx` — validated contact form UI.
- `FloatingDock.tsx` — floating social links.
- `KishuChat.tsx` — local FAQ chat widget.
- `CursorFollower.tsx` — soft, trailing brand-color cursor glow for fine-pointer devices.

The hidden `.aistudio/` working-artifact folder was removed after its temporary images were saved into `aistudio-images/`. The `Images/` and `aistudio-images/` folders are archival/source copies; the website serves assets from `public/` and uses application images from `src/assets/`.

## Getting started

### Requirements

- Node.js
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite starts the development server on port `3000`.

### Other commands

```bash
npm run lint    # TypeScript check (tsc --noEmit)
npm run build   # Create the production build in dist/
npm run preview # Preview the production build locally
```

## Environment variables and integrations

The current frontend does not require `GEMINI_API_KEY` or `APP_URL` to run. `.env.example` and some dependencies are part of the AI Studio scaffold, but the current source code does not make Gemini API calls or run an Express backend. The chat responses are stored in `src/data/portfolioData.ts`.

## Build output

`npm run build` generates `dist/`. This folder and `node_modules/` are generated locally and are excluded from version control; do not edit build output directly.
=======
# Janindu-Sahan-Portfolio
Janindu Sahan Portfolio
>>>>>>> dc36415ba65dbdb808b6cd7d95eda9f5766317d6

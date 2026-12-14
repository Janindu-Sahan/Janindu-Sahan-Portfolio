

# Personal Portfolio

A responsive single-page portfolio built with React, TypeScript, and Vite. It showcases profile information, skills, services, projects, experience, education, and contact details, with animated transitions and light/dark themes.

## Features

- Portfolio sections for the hero, about, skills, services, projects, experience, education, and contact.
- Responsive navigation, a floating social dock, and light/dark themes. The selected theme is saved in browser local storage.
- Motion and GSAP ScrollTrigger entrance/stagger animations that respect the user's reduced-motion preference.
- Lenis smooth scrolling for wheel input and in-page anchor links, disabled for reduced-motion preferences.
- A soft `#5E071C` and violet cursor glow with a smooth trailing effect; the native cursor remains visible, and the glow is disabled for touch and reduced-motion preferences.
- A Kishu AI chat widget that answers using local FAQ data and simple keyword matching. It does not currently call Gemini or another AI service.
- A contact form with client-side validation that sends messages by email through [Web3Forms](https://web3forms.com), with success and error states.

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
├── dist/                        # Generated production output (after npm run build)
├── node_modules/                # Installed dependencies (after npm install)
├── public/                      # Static files served as-is by Vite
├── src/
│   ├── assets/images/           # Portfolio, project, and profile images used by the app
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
- `Contact.tsx` — validated contact form that submits to Web3Forms.
- `FloatingDock.tsx` — floating social links.
- `KishuChat.tsx` — local FAQ chat widget.
- `CursorFollower.tsx` — soft, trailing brand-color cursor glow for fine-pointer devices.

Application images are stored in `src/assets/images/` and imported by `portfolioData.ts`, so Vite bundles the referenced images with the app.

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

The contact form needs `VITE_WEB3FORMS_ACCESS_KEY`. Create a free access key at [web3forms.com](https://web3forms.com) with the email address that should receive messages, put it in `.env.local` for local development, and add it to the Vercel project's environment variables for deployments. Without it, the form shows an error that points visitors to the email link.

## Build output

`npm run build` generates `dist/`. This folder and `node_modules/` are generated locally and are excluded from version control; do not edit build output directly.

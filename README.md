# Muhammad Idham Cyberpunk Portfolio

A production-ready static personal portfolio for Muhammad Idham, designed for infrastructure, cloud, monitoring, cybersecurity, automation, and full-stack IT work. The interface uses a professional cyberpunk direction with neon accents, glassmorphism panels, subtle motion, terminal-inspired sections, and responsive layouts.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- ESLint
- Prettier
- Vercel static deployment

## Local Setup

Use Node.js 20 or newer.

```bash
npm install
npm run dev
```

The development server will print a local URL, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

The production files are generated in `dist/`.

## Vercel Deployment

1. Push this project to a GitHub repository.
2. Open Vercel and choose **Add New Project**.
3. Import the repository.
4. Keep the framework preset as **Vite**.
5. Use `npm run build` as the build command.
6. Use `dist` as the output directory.
7. Deploy.

The included `vercel.json` already sets the Vite framework, build command, and output directory.

## Customization Guide

- Update name, role, headline, and CTA copy in `src/components/Hero.tsx`.
- Update professional summary and focus areas in `src/components/About.tsx`.
- Update skills in `src/data/skills.ts`.
- Update projects, repository links, and demo links in `src/data/projects.ts`.
- Update experience history in `src/data/experience.ts`.
- Update email, LinkedIn, and GitHub links in `src/data/contact.ts`.
- Adjust colors, shadows, fonts, and background utilities in `tailwind.config.ts`.
- Global behavior and accessibility styles live in `src/index.css`.

## Project Structure

```text
src/
  assets/
  components/
  data/
  lib/
  types/
  App.tsx
  index.css
  main.tsx
```

## Quality Notes

- Fully static: no backend, database, or contact form service.
- Mobile-first responsive layout.
- Semantic section structure.
- Keyboard-friendly navigation and links.
- Centralized data files for repeated content.
- Motion respects `prefers-reduced-motion`.

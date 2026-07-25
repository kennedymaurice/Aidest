# Aidest Frontend

Frontend-only website foundation for Aidest Consultancy Group.

## Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS 4
- Motion for React
- React Router
- React Icons
- React Hook Form
- Zod

## Requirements

- Node.js 22.12 or newer
- Yarn

## Install and run

```bash
yarn
yarn dev
```

## Production checks

```bash
yarn typecheck
yarn lint
yarn build
yarn preview
```

## Architecture

The project keeps content, types, pages, layouts, reusable components, sections,
cards, forms, hooks, and utilities separate. Public content is currently stored
in TypeScript data files so that a backend can be connected later without
redesigning the frontend.

## Brand tokens

The primary design tokens are declared in `src/index.css` using Tailwind CSS 4's
CSS-first `@theme` configuration.

Core utilities include:

- `bg-aidest-navy`
- `text-aidest-blue`
- `text-aidest-green`
- `bg-aidest-surface`
- `border-aidest-border`
- `max-w-8xl`
- `shadow-soft`
- `shadow-card`
- `rounded-4xl`

## Fonts

The theme is prepared for Manrope headings and Inter body copy. Add licensed or
approved webfont files under `src/assets/fonts/`, then define their `@font-face`
rules in `src/index.css`.
# Aidest

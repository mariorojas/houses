# Houses

A curated mosaic of design-forward houses from around the world, built with Next.js 15, React 19, Tailwind CSS 4, and Turbopack for near-instant reloads. The experience spotlights architecture, locality, and artisanship with a typography-first layout.

## Overview

Houses is a lightweight showcase that highlights distinctive stays and studio spaces, drawing visual inspiration from the landing page at [stayannex.com](https://stayannex.com/). It focuses on:

- Warm editorial styling inspired by print magazines.
- Square image tiles sourced from Unsplash for a consistent gallery grid.
- Responsive layouts that keep the grid balanced across breakpoints.
- Minimal navigation and footer links to keep attention on the properties.

## Features

- Dynamic year in the footer so the site always feels current.
- Grid layout that scales from single-column on phones to three columns on large screens.
- Hover states and subtle opacity shifts for refined interactions.
- Centralized data array (`app/page.tsx`) to quickly add or reorder featured houses.

## Tech Stack

- [Next.js 15](https://nextjs.org) with the App Router and Turbopack dev server.
- [React 19](https://react.dev) functional components.
- [Tailwind CSS 4](https://tailwindcss.com) utility classes for layout and typography.
- [TypeScript](https://www.typescriptlang.org) for safer component code.

## Getting Started

Prerequisites:

- Node.js 18.17+ (or any version supported by Next.js 15)
- npm, pnpm, yarn, or bun

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` to explore the mosaic. Edits to files in `app/` hot-reload automatically.

## Available Scripts

| Command        | Description                         |
| -------------- | ----------------------------------- |
| `npm run dev`  | Starts Next.js with Turbopack       |
| `npm run build`| Creates an optimized production build |
| `npm start`    | Serves the production build         |

## Project Structure

```
app/
  page.tsx        # Main Houses grid and layout
components/       # Reusable UI (unused placeholder for now)
lib/              # Future data/helpers
public/           # Static assets
```

## Deployment

Deploy to any platform that supports Node.js (Vercel, Netlify, Render, etc.). For Vercel:

1. Push the repository to GitHub.
2. Import the repo on Vercel and select the Next.js preset.
3. Set any environment variables if needed (none by default).

The build command is `npm run build` and the output directory is `.next`.

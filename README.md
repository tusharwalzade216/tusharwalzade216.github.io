# Tushar Walzade — Portfolio (Next.js + TypeScript · Notion Workspace)

A clean, modular, static-export Next.js (App Router) + TypeScript + Tailwind CSS portfolio built with a minimal **Notion Workspace** design.

## Features
- **Strict TypeScript** data contracts (`src/types/portfolio.ts`)
- **Single source of truth** for resume content (`src/data/portfolio.ts`)
- **Command Palette (`⌘K` / `Ctrl+K`)** for instant keyboard-accessible section navigation
- **Filterable Project Accordions** with mobile-safe overflow protection
- **GitHub Pages Ready** via `output: "export"` and `.github/workflows/deploy.yml`

## Getting Started
```bash
npm install
npm run dev
```

## Production Static Build
```bash
npm run build
```
Generates static files in `./out`, ready for GitHub Pages.

## Adding Your Resume PDF
Place your finalized PDF at `public/resume.pdf` (e.g., renamed from `Tushar_Walzade_Senior_Frontend_Engineer_React_TS_10Yrs.pdf`).

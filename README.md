# Rahul Industries — Multi-Page Website

Multi-page web application for **Rahul Industries** (Makarpura GIDC, Vadodara), built with React 19, Vite, TypeScript, and Tailwind CSS v4.

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Copy `.env.example` to `.env.local` and configure your environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start the Vite development server on port `3000`
- `npm run lint` — Run TypeScript type-checking (`tsc --noEmit`)
- `npm run build` — Build the production bundle into `dist/` (and mirror static HTML exports to `out/`)
- `npm run preview` — Preview the production build locally

## Vercel Deployment

The project includes `vercel.json` configured with `cleanUrls: true`, `trailingSlash: false`, and security/robots headers.

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

Deploy via Vercel CLI:
```bash
vercel --prod
```

# Sathyanarayana General Store Website

Modern React + Vite website for **Sathyanarayana General Store** with bilingual content (English/Telugu), responsive layout, dark mode, contact/QR sections, and Paytm payment gateway integration scaffold.

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS
- Framer Motion
- Express (for Paytm server endpoints)

## Features

- Responsive single-page storefront
- Light/Dark theme toggle
- English/Telugu content switching
- Services, About, Pay, Contact sections
- Payment method chips with logos/icons
- Paytm checkout integration flow (frontend + backend init/callback)
- SEO meta tags + favicon support

## Project Structure

- `src/` – React app source
- `public/` – static assets (logos, images, icons)
- `server/` – Express backend for Paytm APIs

## Local Setup

1. Install dependencies:

```bash
npm install
```

1. Create env file from template:

```bash
cp .env.example .env
```

1. Fill required Paytm values in `.env`:

- `PAYTM_MID`
- `PAYTM_MKEY`
- `PAYTM_ENV` (`stage` or `production`)
- `PAYTM_CALLBACK_URL`
- `PAYTM_FRONTEND_CALLBACK_URL`

## Run

### Frontend only

```bash
npm run dev
```

### Backend only

```bash
npm run server
```

### Frontend + Backend together (recommended)

```bash
npm run dev:all
```

## Build

```bash
npm run build
```

## Notes

- Build artifacts in `dist/` are ignored via `.gitignore`.
- `public/Downloads/` is intentionally excluded from Git tracking.
- Current branch in repo is `master`.

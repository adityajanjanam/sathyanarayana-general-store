# Sathyanarayana General Store Website

React + Vite website for Sathyanarayana General Store with bilingual content (English/Telugu), dark mode, responsive layout, and Paytm payment flow support.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev:all
```

## Required Environment Variables

- `PAYTM_MID`
- `PAYTM_MKEY`
- `PAYTM_ENV` (`stage` or `production`)
- `PAYTM_CALLBACK_URL`
- `PAYTM_FRONTEND_CALLBACK_URL`

## Scripts

- `npm run dev` – frontend (Vite)
- `npm run server` – backend (Express for Paytm APIs)
- `npm run dev:all` – frontend + backend
- `npm run build` – production build

## Key Features

- Responsive single-page storefront
- Light/Dark theme toggle
- English/Telugu language switch
- Services, About, Pay, Contact sections
- Paytm checkout init + callback flow

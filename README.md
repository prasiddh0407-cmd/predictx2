# PredictX IoT

PredictX IoT is a React + Vite application for visualizing IoT device telemetry and prediction results. This repository contains the frontend, utilities, and mock data to run the app locally.

## Features

- Dashboard with telemetry and prediction summaries
- Mock data for local development (`/utils/mockData.ts`)
- TypeScript, React, Vite, TailwindCSS

## Run locally

**Prerequisites:** Node.js (16+)

1. Install dependencies:

```bash
npm install
```

2. Create a local env file and set required values:

```bash
cp .env.example .env.local
# Edit .env.local and set GEMINI_API_KEY and APP_URL as needed
```

3. Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal (typically http://localhost:5173).

## Build

```bash
npm run build
```

## Environment variables

- `GEMINI_API_KEY` — API key used for Gemini AI calls (if applicable).
- `APP_URL` — Base URL for the running app (used for callbacks or absolute links).

Set these values in `.env.local` or via your deployment environment.

## Notes

- The app uses mock data by default. Replace `/utils/mockData.ts` or integrate your own backend for real data.
- If you'd like a custom header image for this README, tell me and I can add one.

---

Maintainer: PredictX IoT team

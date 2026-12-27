# eFHUB Mini App

Responsive eFootball-style player database and squad builder built with React, Vite, and TypeScript. It runs in a browser and uses Telegram Mini App features when opened from Telegram.

## Run locally

```bash
npm install
npm run dev
```

For a production bundle:

```bash
npm run build
npm run preview
```

## Telegram setup

Serve the production app over HTTPS, configure its URL as your bot's Mini App URL, and open it through Telegram. The app detects Telegram automatically; outside Telegram, haptics and native buttons gracefully fall back to browser UI.

# Lavesh & Jinal · Engagement invitation

An animated engagement invitation built with Next.js.

- A 9:16 invitation "film": gold rings drop in, the names write in gold script, then the date, time and venue play scene by scene before it settles on the full card. Tap the card to skip ahead.
- Falling rose petals, a live countdown, and buttons for Google Calendar, Google Maps directions, copying the hashtag and downloading the printable card (`public/lavesh-jinal-invite.jpg`).

**Monday, 18 January 2027 · 11 AM – 3 PM**
Tirupati Banquet Hall, Tirupati Heights, Shri Maheshwari Bhawan Rd, near Fire Brigade, Bhayandar West, Mira Bhayandar, Maharashtra 401101
#JINGOTHISLAV

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the details

All event details live in `app/event.ts`. The animated card is in `app/components/Film.tsx` and the styles in `app/globals.css`.

## Deploy

Every push to `main` builds a static export and publishes it to GitHub Pages
(`.github/workflows/deploy-pages.yml`), at https://lavesh-jinal.github.io/engagement-invite/

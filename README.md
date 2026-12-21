# Lavesh & Jinal · Engagement invitation

An animated engagement invitation built with Next.js.

- A royal maroon & gold hero: a gold jharokha arch that draws itself, ॥ जय जिनेन्द्र ॥ with the Mangal Kalash, swinging temple bells, rising gold dust, a pair of elephants and the names revealed letter by letter in gold foil.
- Sections for the invitation, a live countdown, when and where (with Google Calendar, directions and an embedded map), the hashtag, and the printable card (`public/lavesh-jinal-invite.jpg`) to download.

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

All event details live in `app/event.ts`. The page layout is in `app/page.tsx` and the styles in `app/globals.css`.

## Deploy

Every push to `main` builds a static export and publishes it to GitHub Pages
(`.github/workflows/deploy-pages.yml`), at https://lavesh-engage-jinal.github.io/

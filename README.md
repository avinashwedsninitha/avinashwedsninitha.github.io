# Avinash & Ninitha · Wedding Invitation

A Christian wedding invitation built with React + TypeScript + Vite, deployed to GitHub Pages.

Live: https://shinydidde.github.io/invitation/

## Edit the details

All text (names, parents, date, venues, times, verses, story, RSVP number) lives in
[`src/config.ts`](src/config.ts). Anything in `[square brackets]` is still a placeholder.

## Add photos & music

Drop files into `public/` with these names (JPG, portrait shots work best for the arches):

| File | Used for |
| --- | --- |
| `public/images/couple-hero.jpg` | Soft background behind the names (landscape) |
| `public/images/groom.jpg` | Groom arch portrait |
| `public/images/bride.jpg` | Bride arch portrait |
| `public/images/couple.jpg` | "Our Story" photo |
| `public/images/gallery-1.jpg` … `gallery-6.jpg` | Gallery (missing ones are skipped) |
| `public/images/og-image.jpg` | Link preview on WhatsApp etc. (1200×630) |
| `public/music/wedding.mp3` | Background music (starts when the envelope is opened) |

Until a photo is added, a soft placeholder is shown in its place.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Every push to `main` builds and publishes via `.github/workflows/deploy.yml`
(Settings → Pages → Source: **GitHub Actions**).

# Our Story — A Cinematic Anniversary Film

A private, seven-scene interactive film for Chompoo, beginning **17 May 2023**.
React + Vite + Framer Motion + Lucide. No backend, no analytics, no tracking.

## Run

```bash
npm install
npm run dev        # local development
npm run build      # production build → dist/
npm run preview    # serve the production build
```

## Structure

```
src/
  App.jsx            scene state, keyboard nav, replay
  components/        Gate, Counter, Lightbox, Stars, SceneFrame, Chrome (top bar + footer nav)
  scenes/            Scene01Opening … Scene07Final
  data/              config.js (date, code) · content.js (all words, gallery, timeline) · images.js
  hooks/             useAnniversary (calendar counter) · useAudio (opt-in music)
  assets/images/     all pictures (labeled placeholders by default)
  assets/audio/      optional theme.mp3
  styles/            base · gate · scenes · components
```

## Add your own photographs

Every image is a **labeled placeholder** (a gradient with "PLACEHOLDER IMAGE" printed on it). No fake photos are used.

1. Put your photo in `src/assets/images/` using the **same base name** as the placeholder, in `jpg`, `jpeg`, `png` or `webp`. A real photo automatically replaces the `.svg` placeholder.
2. Names: `hero`, `beginning`, `moments`, `years`, `letter`, `future`, `final` (scene backgrounds) · `gallery-1`…`gallery-6` · `timeline-1`…`timeline-4`.
3. Edit captions in `src/data/content.js` (`gallery`). The "PLACEHOLDER" tag disappears once a real photo is used.
4. Add more gallery or timeline items by adding rows to those arrays plus matching image files.

Tip: resize photos to ~1800px wide and compress them (under ~400 KB each) so the site loads quickly on phones.

## Timeline (Scene 04)

Edit `timeline` in `src/data/content.js`. Items marked `[PLACEHOLDER …]` are not real events — replace them with your own dates and memories.

## Change the access code

Edit `ACCESS_CODE` in `src/data/config.js` (default `17052023`, max 8 digits in the input — change `maxLength` in `components/Gate.jsx` for longer codes).

## Music

Place your own **licensed or self-owned** audio at `src/assets/audio/theme.mp3` (`.m4a`, `.ogg`, `.wav` also work). Music never autoplays; the speaker button in the top bar starts and mutes it. With no file the button shows as unavailable.

## Controls

← / → (or Previous / Next) change scenes · Home / End jump · Esc closes the photo viewer · the dots jump to any scene · "Watch our story again" resets everything.

## Privacy — read this before deploying

The entry screen is **not real security**. The code is stored in the JavaScript bundle, so anyone who can open the URL can read it. Treat it as a doorbell, not a lock.

For a genuinely private gift, protect the site at the hosting level:

- **Cloudflare Pages + Cloudflare Access** — restrict to her email address (free tier covers a few users).
- **Netlify** — site-wide password protection (paid plans), or Netlify Identity.
- **Vercel** — Password Protection (paid plans) or a small middleware check.
- **Any host** — put it behind HTTP basic auth (nginx `auth_basic`, Caddy `basicauth`).
- **Simplest option** — don't host it publicly: run `npm run build` and open `dist/` via `npm run preview` on your own device, or share the `dist` folder directly.

Also: the site sets `noindex` so search engines are asked to skip it, personal photos are bundled in the build (anyone with the URL can fetch them), and the only external request is Google Fonts. To remove even that, self-host the fonts.

No analytics, ads, cookies, comments, or tracking are included.

## Accessibility

Reduced-motion preferences are respected (animations, transitions and Ken Burns drift are disabled). Controls are at least 44px, safe-area insets are handled for iPhone, and all interactive elements are keyboard reachable.

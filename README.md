# Wealth Hajoh — portfolio

The whole page is one Lagos danfo route: a 3D danfo in the hero, every section is a numbered stop, a transit map on the right edge tracks where you are, and the conductor announces each new stop.

Next.js 16, React 19, GSAP 3, Lenis, Motion and Three.js (React Three Fiber + drei). Fonts: Jokerman (display), Bricolage Grotesque, JetBrains Mono.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Adding an app

Installable apps live in `lib/apps.ts`. Each entry appears in the sideways "Install them" strip and in the
project archive (under **Apps**). Put two screenshots and an icon in `public/apps/` named
`<id>-<name>.webp` and `<id>-icon.webp`. `page` is the app's landing page; `tone` picks the card colour
(`paper`, `mint`, `coral`, `ink`).

## How the motion works

All page-wide motion is in `components/motion.tsx`. Components opt in with markup, so most of them stay
server components:

| Markup | Effect |
| --- | --- |
| `<Split text="..." />` (`components/split.tsx`) | Letters drop in on scroll. Use `lines` and `/` to break lines. |
| `data-reveal` | Fades and rises in. |
| `data-stagger` | Its children rise in one after another. |
| `data-count` | The first number in the text counts up. |
| `data-magnetic="0.3"` | Pulls toward the pointer (`.btn` gets this automatically). |
| `data-cursor="Label"` | The cursor turns into a bubble with that label. |
| `<Ticker dir={-1} />` | Marquee that speeds up, skews and reverses with your scroll. |
| `.sec-ink`, `.sec-paper` | Section opens out from a rounded card as it arrives. |

Other pieces:

- `components/preloader.tsx`: counter and curtain. It waits for fonts (up to 2.5 s), then fires an `intro` event that plays the hero.
- `components/apps.tsx`: pins the apps section and scrolls it sideways on screens 900px and wider; below that it's a swipeable row.
- `components/cursor.tsx`: the coral cursor, only on mouse and trackpad devices.

A small script in `app/layout.tsx` adds the `m` class to `<html>` before first paint so the hero can start
hidden behind the preloader. If the motion code doesn't load within 6 seconds, the class is removed and
everything shows.

**Full ride or calm ride.** The gate asks before anything moves. If the visitor's device is set to reduce motion (Windows "Animation effects" off, iOS "Reduce Motion" on), a "Calm ride" switch appears there, already on; they can turn it off for the full experience. The choice is remembered (`localStorage` key `wh-motion`) and can be changed later in the menu under Ride settings. The calm ride keeps the page still, and the apps strip becomes a normal sideways scroller. See `lib/boarding.ts`.

## The danfo pieces

| File | What it does |
| --- | --- |
| `components/danfo-scene.tsx` | The 3D bus, built from primitives with toon shading and ink outlines. Turns toward the pointer, idles with an engine shake, drives off as you scroll, hops when tapped. Stops rendering when off screen. |
| `components/danfo.tsx` | Loads the scene only in the browser, falls back to a flat SVG bus without WebGL, and shows the conductor's call when you tap it. |
| `components/nav.tsx` | The HUD: mark, sound toggle, Hire me, the circle menu, Lagos time, the current stop, the route map and the "Next stop!" announcer. Sections join the route with `data-stop="Name"`. |
| `components/stop.tsx`, `lib/route.ts` | The bus-stop eyebrow on each section. Every section is a real Lagos stop (Oshodi, Yaba, Marina, Computer Village, Third Mainland, Lekki, Ijora, Idumota, Surulere, Obalende), and `route.ts` also holds the conductor's calls. |
| `components/park.tsx` | The Idumota bus park: every screenshot scattered on a plane you drag around (in the Everything else section). |
| `components/route-sign.tsx` | The danfo route board hanging in Contact. Swings when you scroll past; grab and fling it. |
| `components/lagos-skyline.tsx` | The Lagos silhouette and moving road behind the hero danfo. |
| `lib/sound.ts` | The horn and bus bell, synthesized with Web Audio (no audio files). Off until the visitor picks "Board with sound". |
| `components/ometer-section.tsx`, `lines.tsx`, `builds.tsx`, `work.tsx`, `systems.tsx`, `about.tsx` | Ometer playground, giant sliding word lines, the stacking Shipped deck, the hover-preview work index, the typing terminal, and the bento About. |

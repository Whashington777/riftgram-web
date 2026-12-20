# RiftGram Web

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-r187%20%2B%20R3F-black?style=flat-square&logo=threedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=black)

![RiftGram Web Preview](assets/preview.webp)

Interactive promotional landing page for **RiftGram** (an Android Telegram client concept) built with **Next.js 16**, **React 19**, **React Three Fiber / Three.js**, **GSAP ScrollTrigger**, and **Lenis**.

## How It Works (Architecture)

### 1. Zero-Rerender Scroll → WebGL Bridge (`lib/rig.ts`)
Rather than pushing scroll progress through React state on every frame, **GSAP ScrollTrigger** writes directly into a plain shared mutable object:
`{ intro, hero, layersIn, layers, layersOut, cta, scroll, vel }`.
The Three.js / R3F `useFrame` loop reads those numbers every frame with zero React reconciliation overhead.

### 2. Procedural 3D Emblem from SVG Paths (`lib/mark.ts`)
The split paper-plane mark is defined as 4 raw cubic Bézier SVG path strings (`PETALS`) and turned into 3D geometry in Three.js, letting individual petals animate independently during scroll transitions while staying crisp at any camera distance.

### 3. Lenis + GSAP Sync & Word-Split Reveal (`components/Motion.tsx`)
- Drives **Lenis** from GSAP's unified RAF ticker (`lenis.raf(t * 1000)`) so smooth scroll inertia and ScrollTrigger stay locked to the same frame clock.
- Walks DOM text nodes recursively with a `DocumentFragment` to wrap words in `<span class="w">` without breaking nested inline elements.
- Checks `prefers-reduced-motion: reduce` and immediately settles animations to final opacity when reduced motion is enabled.
- Resets `history.scrollRestoration = "manual"` on mount so the opening scroll choreography starts deterministically.

### 4. Client-Only 3D Boundary (`components/SceneLoader.tsx`)
Isolates WebGL / Three.js behind a dynamic client-side loader so SSR HTML and interactive DOM sections render immediately while the GPU scene initializes.

## Highlights

- Real-time 3D starfield/nebula backdrop and scroll-choreographed metallic emblem
- Interactive settings mockup (`SettingsPanel.tsx`) with live privacy toggles and sidebar tabs
- Appearance carousel (`Carousel.tsx`) and plugin permission-review cards
- Custom dark glassmorphic styling (`app/globals.css`)

## Tech Stack

| Category | Packages |
| --- | --- |
| Framework | Next.js `16.4`, React `19.3`, TypeScript |
| 3D / WebGL | `three`, `@react-three/fiber`, `@react-three/drei` |
| Motion & Scroll | `gsap` (`ScrollTrigger`), `lenis` |
| Styling | Custom CSS with dark glassmorphism (`app/globals.css`) |

## Project Structure

```text
riftgram-web/
├── app/
│   ├── globals.css           # Theme tokens, glassmorphic styles & layout
│   ├── layout.tsx            # Root layout & metadata
│   └── page.tsx              # Main landing page sections
├── components/
│   ├── Backdrop.tsx          # Ambient background layer
│   ├── Carousel.tsx          # Appearance feature carousel
│   ├── Mark.tsx              # Brand mark component
│   ├── Motion.tsx            # Lenis + GSAP scroll choreography
│   ├── Scene.tsx             # Three.js / R3F WebGL scene
│   ├── SceneLoader.tsx       # Client-side dynamic loader for Scene
│   └── SettingsPanel.tsx     # Interactive privacy settings mockup
├── lib/
│   ├── mark.ts               # SVG Bézier petals for 3D emblem geometry
│   └── rig.ts                # Shared mutable scroll → WebGL state bridge
├── public/
│   └── mark.svg              # Vector brand icon
├── assets/
│   └── preview.webp          # Animated README showcase
├── next.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

> Unofficial fan/concept showcase — not affiliated with Telegram FZ-LLC.

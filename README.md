# RiftGram Web

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-r187%20%2B%20R3F-black?style=flat-square&logo=threedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=black)

![RiftGram Web Preview](assets/preview.webp)

Interactive promotional landing page for **RiftGram** (an Android Telegram client concept). Built with **Next.js 16**, **React 19**, **React Three Fiber / Three.js**, **GSAP**, and **Lenis** smooth scrolling — featuring a real-time 3D metallic logo that reacts to scroll progression, glassmorphic dark UI, and interactive product mockups.

## Highlights

- **Real-time 3D WebGL background (`Scene.tsx`, `lib/mark.ts`, `lib/rig.ts`)** — animated starfield/nebula backdrop with a custom 3D split paper-plane emblem driven by scroll position.
- **Choreographed scroll experience (`Motion.tsx`)** — smooth inertia scrolling via **Lenis** synced with **GSAP** section animations.
- **Interactive settings mockup (`SettingsPanel.tsx`)** — clickable sidebar categories and live toggles simulating client privacy controls.
- **Appearance carousel (`Carousel.tsx`)** — showcases UI themes, music player lyrics, custom icons, and settings layouts.
- **Lazy-loaded 3D canvas (`SceneLoader.tsx`)** — keeps initial page rendering responsive with client-side WebGL mounting.
- **Plugin permissions preview** — highlights the sandboxed Python plugin concept with explicit permission cards.

## Tech Stack

| Category | Packages |
| --- | --- |
| Framework | Next.js `16.4`, React `19.3`, TypeScript |
| 3D / WebGL | `three`, `@react-three/fiber`, `@react-three/drei` |
| Motion & Scroll | `gsap`, `lenis` |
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
│   ├── mark.ts               # Procedural 3D emblem geometry
│   └── rig.ts                # Scroll-driven camera & object rig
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

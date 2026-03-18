# Aditya Chauhan - Cinematic Storytelling Portfolio

This is a premium, 3D storytelling portfolio built with Next.js 14, Framer Motion, and React Three Fiber.
It creates a cinematic, scroll-driven experience where each section tells a chapter of Aditya's journey.

## Stack
- Framework: Next.js 14 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Animation: Framer Motion
- Smooth Scroll: Lenis React
- 3D Graphics: React Three Fiber + Drei
- Icons: Lucide React
- UI: shadcn/ui (custom tailored)

## Getting Started

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   # (Using --legacy-peer-deps handles the strict React 18 peer requirements of Three.js ecosystem and some gesture libraries)
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Features
- **Global Scene Elements**: Persistent custom smooth cursor and animated starfield background
- **Scroll Sequence**: 10 immersive chapters loaded dynamically out of sequence for better performance
- **Accessible Interactions**: Uses `lenis` for smooth momentum scrolling with fallback support. respects system accessibility "reduced-motion" settings
- **Next.js Optimized**: Lazy loading 3D assets via `next/dynamic` and React Suspense boundaries

Designed and engineered globally for an unparalleled browsing experience.

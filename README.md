# Inspecter AI — Next.js

A full Next.js 14 implementation of the Inspecter AI website.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **CSS Variables** (no Tailwind — full custom design system)
- **Google Fonts**: Inter + Instrument Sans + JetBrains Mono

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
inspecter-ai/
├── app/
│   ├── layout.tsx        # Root layout with font imports + metadata
│   ├── page.tsx          # Main page — assembles all sections
│   └── globals.css       # CSS variables, tokens, animations
├── components/
│   ├── Icons.tsx         # SVG icon symbol definitions
│   ├── Navbar.tsx        # Fixed navigation + theme toggle
│   ├── Hero.tsx          # Hero section with animated report card
│   ├── Features.tsx      # Alternating feature rows
│   ├── Sections1.tsx     # Marquee, PainPoints, Stats, Eyebrow
│   ├── Sections2.tsx     # UseCases, Process, Why, Roadmap, CTA, Footer
│   └── ClientEffects.tsx # Custom cursor, scroll progress, reveal observer
└── next.config.js
```

## Design System

### Colors (CSS Variables)
| Token | Value | Usage |
|-------|-------|-------|
| `--lime` | `#C8FF47` | Primary accent, CTAs, progress bars |
| `--coral` | `#FF6347` | Secondary accent, gradient endpoints |
| `--bg` | `#0C0906` (dark) | Page background |
| `--txt` | `#F2EDE4` (dark) | Primary text |

### Typography
- **Display**: Inter (headings, stats, large numbers)
- **Body**: Instrument Sans (paragraphs, UI text)
- **Mono**: JetBrains Mono (labels, badges, code-style metadata)

## Features
- ✅ Dark / Light mode toggle (persists via data-theme attribute)
- ✅ Custom cursor with lag effect
- ✅ Scroll progress bar
- ✅ Staggered scroll reveal animations
- ✅ Interactive use case tabs
- ✅ Clickable process timeline with live preview panel
- ✅ Magnetic button effect
- ✅ 3D tilt on report card
- ✅ Animated progress bars
- ✅ Infinite marquee strip
- ✅ Grain texture overlay
- ✅ Fully responsive

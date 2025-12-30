# Honamii Portfolio Website

A modern, responsive portfolio website for **Honamii**, a character artist specializing in anime-style illustrations, VTuber designs, and Live2D models.

## Features

- Clean monochromatic design with purple accent
- Dark/light mode toggle
- Smooth scroll animations with Framer Motion
- Interactive pricing calculator
- Responsive layout (mobile, tablet, desktop, 2K displays)
- Gallery with lightbox view
- Testimonials carousel

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Framework |
| Vite 6 | Build tool & dev server |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at `http://localhost:3000`

## Project Structure

```
├── App.tsx                 # Main app with sidebar layout
├── index.tsx               # Entry point
├── components/
│   ├── Sidebar.tsx         # Navigation + brand + theme toggle
│   ├── Hero.tsx            # Hero section with video
│   ├── VideoShowcase.tsx   # Video showcase section
│   ├── FeaturedWork.tsx    # Gallery grid + lightbox
│   ├── Services.tsx        # Services offered
│   ├── Pricing.tsx         # Interactive price calculator
│   ├── Testimonials.tsx    # Client testimonials carousel
│   ├── FAQ.tsx             # Accordion FAQ
│   ├── Contact.tsx         # Contact CTA + social links
│   ├── Reveal.tsx          # Scroll animation wrapper
│   ├── MagneticButton.tsx  # Magnetic hover effect button
│   └── Lightbox.tsx        # Full-screen image viewer
├── styles/
│   └── globals.css         # Tailwind imports + custom styles
├── public/
│   └── compressedImages/   # Optimized images and videos
└── tailwind.config.js      # Tailwind configuration
```

## Design System

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `accent-500` | `#a550bb` | Primary purple accent |
| `neutral-50` | `#fcfcfc` | Light backgrounds |
| `neutral-900` | `#171717` | Dark backgrounds/text |

### Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Wide screens |
| `3xl` | 2560px | 2K displays |

## Deployment

The site is configured for Netlify deployment. Push to `main` branch triggers automatic builds.

## Social Links

- [Discord](https://discord.gg/mvzVwUjE)
- [X (Twitter)](https://x.com/honamiiart)
- [ArtStation](https://www.artstation.com/keychainz4)
- [Pixiv](https://www.pixiv.net/users/43277197)
- [Instagram](https://www.instagram.com/honamiiart/)
- [Ko-fi](https://ko-fi.com/honamiiart)

## License

All artwork is copyright Honamii. Code is available for reference.

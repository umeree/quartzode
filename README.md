# Quartzode — Official Website

Premium software company website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Syne (display) + Outfit (body) + JetBrains Mono (mono)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
quartzode/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page (imports all sections)
│   └── globals.css         # Global styles + design tokens
├── components/
│   ├── Navigation.tsx      # Sticky nav with mobile menu
│   ├── Hero.tsx            # Hero section with stats
│   ├── Services.tsx        # Services grid with hover cards
│   ├── Products.tsx        # App showcase (App Store style)
│   ├── Portfolio.tsx       # Case studies with metrics
│   ├── WhyUs.tsx           # Differentiators grid
│   ├── Process.tsx         # 5-phase timeline
│   ├── Testimonials.tsx    # Interactive testimonial carousel
│   ├── CTASection.tsx      # Contact form + copy
│   ├── Footer.tsx          # Full footer
│   └── MotionWrapper.tsx   # Reusable scroll animation wrapper
├── tailwind.config.ts      # Tailwind with custom design tokens
├── tsconfig.json
├── next.config.js
└── package.json
```

## Design System

### Colors
- **Background**: `#070709` (primary), `#0e0e12` (surface), `#141418` (elevated)
- **Accent**: `#00E5CC` (cyan), `#8B5CF6` (purple)
- **Border**: `#1C1C24` (subtle), `#2A2A36` (medium)
- **Text**: `#F0EFF8` (primary), `#8884A0` (secondary), `#4A4860` (muted)

### Typography
- **Display**: Syne (headings, brand)
- **Body**: Outfit (paragraphs, UI)
- **Mono**: JetBrains Mono (labels, code, tags)

### Sections
1. Navigation — sticky, scroll-aware
2. Hero — headline + CTA + stats bar
3. Services — 6-card grid
4. Products — App Store style cards
5. Portfolio — 4 case studies with metrics
6. Why Us — differentiator grid
7. Process — 5-step timeline
8. Testimonials — interactive carousel
9. CTA — contact form
10. Footer — full footer with links

## Deployment

Deploy to Vercel with one click:

```bash
npx vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

## Customization

1. Update company info in `app/layout.tsx` (metadata)
2. Edit section content directly in each component
3. Change accent colors in `tailwind.config.ts` and `globals.css`
4. Connect the contact form to your backend / Resend / Formspree

# Postlo AI Frontend

The all-in-one AI creator platform. Write, generate and publish to every platform — in one place.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI | React 19 |
| Styling | Tailwind CSS v4 + inline styles |
| State Management | Zustand |
| Forms | React Hook Form + Zod |
| HTTP Client | Axios |
| Icons | Lucide React + React Icons |
| Notifications | React Hot Toast |
| Package Manager | pnpm |

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/          # Dashboard route group
│   │   ├── dashboard/        # Main dashboard page
│   │   └── layout.tsx        # Dashboard layout
│   ├── how-it-works/         # How It Works landing page
│   ├── pricing/              # Pricing landing page
│   ├── support/              # Support landing page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home landing page
│   └── globals.css           # Global styles
├── components/
│   ├── landing/              # Public landing page components
│   │   ├── how-it-works/     # How It Works section components
│   │   ├── pricing/          # Pricing section components
│   │   ├── support/          # Support section components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Reveal.tsx        # Shared scroll-reveal animation
│   │   ├── CustomCursor.tsx  # Custom cursor effect
│   │   └── LandingCursor.tsx # Route-conditional cursor wrapper
│   └── dashboard/            # Dashboard UI components
└── lib/
    └── landing-constants.ts  # All static data / content constants
```

## Getting Started

### Prerequisites

- Node.js v18+
- pnpm (`npm install -g pnpm`)

### Installation

```bash
git clone https://github.com/ahmadzaib/postlo-ai-frontend.git
cd postlo-ai-frontend
pnpm install
```

### Development

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

### Start Production Server

```bash
pnpm start
```

### Type Check

```bash
pnpm type-check
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, features, AI studio, testimonials |
| `/pricing` | Pricing — plans, comparison table, FAQ |
| `/how-it-works` | How It Works — timeline, features, FAQ |
| `/support` | Support — channels, contact form, FAQ |
| `/dashboard` | Main app dashboard (authenticated) |

## License

MIT

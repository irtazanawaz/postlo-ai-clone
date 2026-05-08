# Postlo AI Frontend

The all-in-one AI creator platform. Write, generate and publish to every platform — in one place.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5.8 |
| UI | React 19 |
| Styling | Tailwind CSS v4 + inline styles |
| Auth | Clerk |
| State Management | Zustand v5 |
| Server State | SWR v2 |
| Validation | Zod v4 |
| HTTP Client | Axios |
| Media Carousel | Swiper |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Package Manager | pnpm |

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/               # Authenticated dashboard route group
│   │   ├── layout.tsx             # Dashboard shell (sidebar + header)
│   │   ├── overview/              # Home dashboard — stats, recent posts, credits
│   │   ├── create-post/           # Post composer
│   │   ├── ai-post-writer/        # AI caption generator + post composer
│   │   ├── ai-image-studio/       # AI image generation (Flux 2 Pro)
│   │   ├── ai-video-generator/    # AI video generation
│   │   ├── ai-media-gallery/      # Saved AI-generated media
│   │   ├── schedule/              # Schedule calendar
│   │   ├── recent-posts/          # Paginated post history
│   │   ├── connected-accounts/    # OAuth social accounts
│   │   └── settings/              # Profile, security, billing
│   ├── layout.tsx                 # Root layout (Clerk provider, fonts)
│   └── globals.css                # Global styles
├── components/
│   ├── dashboard/
│   │   ├── overview/              # Overview widgets (stats, credits, recent posts)
│   │   ├── settings/              # Settings tabs (AccountTab, SecurityTab, etc.)
│   │   ├── PostComposer.tsx       # Media + account + schedule selector
│   │   ├── PostPreview.tsx        # Live post preview (supports video playback)
│   │   ├── PostViewDialog.tsx     # Post detail dialog (supports video playback)
│   │   ├── ImageCanvas.tsx        # AI image result canvas
│   │   ├── VideoCanvas.tsx        # AI video result canvas
│   │   ├── ScheduleCalendar.tsx   # Calendar view of scheduled posts
│   │   ├── MediaUploader.tsx      # Drag-and-drop / click media upload
│   │   ├── AddAccountDialog.tsx   # Social OAuth connect dialog
│   │   └── ...
│   └── ui/                        # Shared primitives (Dialog, Empty, etc.)
├── lib/
│   ├── api/                       # API request helpers + SWR hook
│   ├── hooks/                     # Feature hooks (usePostForm, useAIWriter, ...)
│   ├── stores/                    # Zustand stores
│   │   ├── authStore.ts
│   │   ├── draftPostStore.ts      # Create Post draft (persisted)
│   │   ├── draftAIPostStore.ts    # AI Post Writer draft (persisted)
│   │   ├── mediaTransferStore.ts  # Cross-page media handoff
│   │   ├── sidebarStore.ts
│   │   └── headerStore.ts
│   ├── hoc/                       # withPageTitle HOC
│   ├── constants/                 # Platform icons, colours
│   └── validation/                # Zod schemas (publish, settings)
├── services/
│   ├── media.ts                   # Multipart S3 upload
│   └── aiImage.ts                 # AI image API wrappers
└── types/                         # Shared TypeScript interfaces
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
| `/overview` | Dashboard home — monthly stats, AI credits, recent posts |
| `/create-post` | Compose and publish a post to multiple accounts |
| `/ai-post-writer` | AI-generated captions with optional context images |
| `/ai-image-studio` | Generate images with Flux 2 Pro |
| `/ai-video-generator` | Generate short-form videos with AI |
| `/ai-media-gallery` | Browse and manage saved AI-generated media |
| `/schedule` | Calendar view of scheduled and published posts |
| `/recent-posts` | Paginated post history with filter (all / scheduled / active) |
| `/connected-accounts` | Connect and manage social media accounts via OAuth |
| `/settings` | Account profile, password/security, billing |

## Key Patterns

### Cross-page media transfer
`mediaTransferStore` (`setPendingMedia` / `consumePendingMedia`) is used to hand media between pages without persisting it to any draft store. The receiving page consumes the pending media once on mount.

### Draft persistence
`draftPostStore` and `draftAIPostStore` use Zustand `persist` middleware (localStorage). Drafts survive page refreshes. They are cleared on successful publish or explicit cancel.

### Post publish flow
`usePostForm` → `buildCreatePostPayloads` groups selected accounts by timing, fires parallel `POST /posts` calls via `Promise.allSettled`, then shows per-outcome toasts.

### Media upload
All uploads use multipart S3 upload (`/media/create-multipart-upload` → sign parts → PUT → `/media/complete-multipart-upload`). Chunks are 5 MB. On any failure the upload is aborted via `/media/abort-multipart-upload`.

## License

MIT

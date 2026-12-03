# Postlo AI — Frontend

Next.js 16 App Router frontend for the Postlo AI social media management platform.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5.8 |
| UI | React 19, Tailwind CSS v4 |
| Auth | Clerk |
| Data fetching | SWR v2 |
| PDF preview | react-pdf (pdfjs-dist v5) |
| Package manager | pnpm |

---

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Development Checks

Run these before committing changes:

```bash
pnpm lint
pnpm type-check
pnpm build
```

---

## Project Structure

```
src/
├── app/
│   └── (dashboard)/
│       ├── page.tsx                  # Home / post composer
│       ├── ai-image-studio/          # AI image generation
│       ├── ai-video-generator/       # AI video generation
│       ├── ai-post-writer/           # AI caption writer
│       ├── ai-media-gallery/         # Uploaded media gallery
│       ├── recent-posts/             # Published / scheduled posts list
│       └── connected-accounts/       # Social account management
├── components/
│   └── dashboard/
│       ├── PostComposer.tsx          # Main compose panel
│       ├── MediaUploader.tsx         # Media + document uploader
│       ├── DocPreview.tsx            # Inline doc thumbnail (emoji card)
│       ├── DocSlidePreview.tsx       # LinkedIn-style PDF page carousel
│       ├── PostPreview.tsx           # Live post preview panel
│       ├── PostViewDialog.tsx        # Full post detail dialog
│       ├── MediaCard.tsx             # Gallery media card
│       └── PublishToAccounts.tsx     # Account / schedule selector
├── lib/
│   ├── hooks/
│   │   ├── usePostForm.ts            # Publish flow state + API calls
│   │   ├── usePublishPlatforms.ts    # Platform list fetcher
│   │   └── usePostPreview.ts        # Preview state (username, board)
│   └── validation/
│       └── publishPost.ts            # Publish-time validation rules
├── services/
│   ├── media.ts                      # Upload APIs (image, video, document)
│   ├── posts.ts                      # Create / fetch posts
│   ├── aiImage.ts                    # AI image generation + gallery
│   └── aiPost.ts                     # AI caption generation
└── types/
    ├── media.ts                      # MediaItem interface
    └── posts.ts                      # Post payload types
```

---

## Media Upload

### Images & Videos
Uploaded via multipart upload:
`/media/create-multipart-upload` → `/media/sign-part` → `/media/complete-multipart-upload`

### Documents (LinkedIn only)
Uploaded via `POST /media/upload-document` (PDF, DOC, DOCX — max 100 MB).

```json
Response: { "path": "https://...", "name": "filename.pdf" }
```

Documents are **not** saved to the media gallery. The returned `path` is used directly in the post payload.

---

## Post Creation

### Image / video post
```json
{
  "type": "now",
  "date": "2026-05-12T10:00:00.000Z",
  "shortLink": false,
  "tags": [],
  "posts": [{
    "integration": { "id": "account-id" },
    "settings": { "__type": "linkedin", "post_type": "post" },
    "value": [{ "content": "caption text", "image": [ ...MediaItem ] }]
  }]
}
```

### Document post (LinkedIn)
```json
{
  "value": [{
    "content": "caption text",
    "media": [{ "type": "document", "path": "https://..." }]
  }]
}
```

---

## Publish Validation Rules

| Rule | Detail |
|---|---|
| Account required | At least one account must be selected |
| Caption limit | Max 2,200 characters |
| Schedule date | Must be a valid future datetime |
| Upload complete | All files must finish uploading before publish |
| Document — max 1 | LinkedIn supports only one document per post |
| Document — LinkedIn only | Blocked if any non-LinkedIn platform is selected |
| TikTok | Requires at least one image or video |
| Instagram | Requires at least one image or video |
| Pinterest | Requires at least one image |
| Empty post | Caption or media required |

---

## Document Preview

`DocSlidePreview` renders PDF documents as a LinkedIn-style page carousel using `react-pdf`.

- **PDF** — actual pages rendered via PDF.js with prev/next navigation (`1 / N`)
- **DOC / DOCX** — styled placeholder card (emoji + filename)
- Used in: `PostPreview`, `PostViewDialog`

`DocPreview` (small thumbnail) is used in: `MediaUploader` file strip, `MediaCard` (gallery), `recent-posts` table.

---

## Media Uploader UX

The `MediaUploader` enforces mutual exclusion between documents and media:

- **Document button** — disabled when images/videos are uploaded, or when a document is already present (max 1 doc)
- **+ (Add more) button** — disabled when a document is uploaded
- Info toast shown when a document is uploaded without a LinkedIn account selected
- Publish-time validation is the final enforcement gate

Supported formats:

| Type | Formats |
|---|---|
| Images | JPG, PNG, GIF, WebP, BMP |
| Videos | MP4, MOV, WebM |
| Documents | PDF, DOC, DOCX (LinkedIn only) |

---

## Environment Variables

Create a `.env.local` file at the project root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_API_URL=
```

Slack integration test successful.

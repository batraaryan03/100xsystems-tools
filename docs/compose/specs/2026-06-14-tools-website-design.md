# 100X Systems Tools Website — Design Spec

## [S1] Problem

Build a tool aggregation website that provides client-side browser tools for everyday file tasks (PDF, image, AI). The site monetizes via ads, targets non-technical users, and runs all processing locally in the browser for privacy.

## [S2] Solution Overview

A Next.js 16 application using feature-first clean architecture. Each tool is a self-contained feature with its own route, UI, and processing logic. All processing happens client-side — no server uploads.

## [S3] Architecture

Feature-first clean architecture with four layers:

```
src/
├── app/                          # Next.js Framework Layer (routes)
│   ├── layout.tsx                # Root layout with nav/footer
│   ├── page.tsx                  # Homepage — tool grid
│   └── tools/
│       ├── [slug]/
│       │   └── page.tsx          # Dynamic tool page
│       ├── compress-pdf/
│       ├── merge-pdf/
│       ├── split-pdf/
│       ├── compress-image/
│       ├── resize-image/
│       ├── remove-background/
│       └── color-picker/
│
├── presentation/                 # UI Layer
│   ├── components/
│   │   ├── atomic/               # Button, Card, Badge, Input, etc.
│   │   ├── composite/            # FileUpload, ToolCard, ToolGrid, etc.
│   │   └── layout/               # Navbar, Footer, PageFrame, Sidebar
│   └── features/
│       ├── home/                 # Homepage components
│       └── tools/                # Shared tool page components
│
├── application/                  # Business Logic Layer
│   ├── hooks/                    # useFileUpload, useToolProcessing, etc.
│   ├── content/                  # Tool descriptions, SEO content
│   ├── validators/               # File type/size validation
│   └── constants/                # Tool registry, categories
│
├── infrastructure/               # External Systems Layer
│   ├── browser/                  # Canvas API, File API, Blob handling
│   ├── models/                   # ONNX model loading (ISNET, etc.)
│   └── storage/                  # IndexedDB, Cache API
│
├── lib/                          # Utilities
│   ├── utils.ts                  # cn(), formatBytes(), etc.
│   └── constants.ts              # App-wide constants
│
└── shared/                       # Shared Types & Constants
    ├── types/                    # Tool, Category, FileResult types
    └── constants/                # Categories, limits
```

Dependency flow: `app → presentation → application → infrastructure`

## [S4] Initial Tools (Phase 1)

| Tool | Slug | Library | Category |
|------|------|---------|----------|
| Compress PDF | compress-pdf | @quicktoolsone/pdf-compress | PDF |
| Merge PDF | merge-pdf | pdf-lib | PDF |
| Split PDF | split-pdf | pdf-lib | PDF |
| Compress Image | compress-image | browser-image-compression | Image |
| Resize Image | resize-image | Canvas API | Image |
| Remove Background | remove-background | @xenova/transformers (ISNET) | AI |
| Color Picker | color-picker | Canvas API | Image |

## [S5] Brand Identity

Reuses 100X Systems branding:

- **Background**: #000000 (primary), #111111 (secondary)
- **Text**: #ffffff (primary), #cccccc (secondary)
- **Accent**: #facc15 (yellow — minimal use for highlights/CTAs)
- **Border**: #333333
- **Font**: Samsung Sharp Sans (from 100xsystems/public/fonts/)
- **Logos**: Reuse from 100xsystems/public/ (100xsystems.webp, 100xsystemsblacklogo.webp)

## [S6] Tool Page Design

Each tool page at `/tools/{slug}`:

1. **Hero Section**: Tool name, description, privacy badge ("Runs in your browser")
2. **Upload Area**: Drag-and-drop or click file input, file type restrictions, size limits
3. **Processing State**: Progress indicator, cancel button
4. **Results Area**: Preview (thumbnail for images, page count for PDFs), download button, file size comparison
5. **Related Tools**: Sidebar with 2-3 related tools
6. **SEO**: Per-tool metadata (title, description, Open Graph)

## [S7] Homepage Design

1. **Hero**: "All your everyday tools in one private place" + privacy messaging
2. **Tool Grid**: Cards with icon, name, description, category badge
3. **Category Filter**: Tabs for All, PDF, Image, AI, Developer
4. **Search Bar**: Client-side fuzzy search across tool names/descriptions
5. **Footer**: Links, privacy policy, "Built by 100X Systems"

## [S8] Tool Registry

Central registry mapping slug → metadata:

```typescript
interface Tool {
  slug: string;
  name: string;
  description: string;
  category: "pdf" | "image" | "ai" | "developer";
  icon: string;           // Lucide icon name
  href: string;
  relatedSlugs: string[];
  fileTypes: string[];    // Accepted MIME types
  maxFileSize: number;    // bytes
}
```

## [S9] Key Dependencies

| Package | Purpose |
|---------|---------|
| next | Framework |
| react / react-dom | UI |
| tailwindcss | Styling |
| shadcn/ui | Component library |
| lucide-react | Icons |
| @quicktoolsone/pdf-compress | PDF compression |
| pdf-lib | PDF merge/split |
| browser-image-compression | Image compression |
| @xenova/transformers | AI models (ONNX) |
| fuse.js | Fuzzy search |

## [S10] Error Handling

- **File too large**: Show max size in upload area, validate before processing
- **Wrong file type**: Accept filter on input, show friendly error
- **Processing failed**: Show error message with retry option
- **Browser incompatible**: Detect WebAssembly support, show upgrade message
- **Model download failed** (AI tools): Show retry, suggest smaller model

## [S11] Testing Strategy

- Unit tests for validators and utility functions
- Integration tests for tool processing pipelines
- E2E tests for upload → process → download flows
- Visual regression for UI components

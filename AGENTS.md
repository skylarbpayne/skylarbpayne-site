# Website Development Guidelines

This is an [Astro](https://astro.build/) website with Tailwind CSS, forked from Astro Cactus.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Before Making Changes

### 1. ALWAYS Preview First

```bash
npm run dev
# Opens at http://localhost:4321

# To expose via Tailscale:
tailscale serve --bg --https=4445 http://localhost:4321
```

### 2. Validate Visually

After changes, take screenshots of:
- Homepage
- About page
- Services page
- At least one blog post
- Toggle light/dark mode (moon icon in nav)

### 3. Check Mobile

Resize browser to ~375px width or use dev tools device mode.

## Project Structure

```
src/
├── content/
│   ├── post/          # Blog posts (markdown)
│   └── note/          # Quick notes
├── pages/
│   ├── index.astro    # Homepage
│   ├── about.astro    # About page
│   ├── services.astro # Services page
│   └── posts/         # Blog listing
├── components/        # Reusable components
├── layouts/           # Page layouts
└── styles/
    └── global.css     # Colors and global styles
```

## Brand Colors (in global.css)

| Color | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| Background | Warm cream | Deep navy | Page background |
| Text | Navy | Cream | Body text |
| Accent | Coral orange | Coral orange | Links, CTAs, highlights |

## Adding Blog Posts

1. Create file: `src/content/post/my-post/index.md`
2. Add frontmatter:
```yaml
---
title: "Post Title"
description: "Brief description"
publishDate: "2026-03-16"
tags: ["ai", "evals"]
---
```
3. Write content in markdown
4. Preview and push

## Key Files

- `src/site.config.ts` - Site metadata, nav links
- `src/styles/global.css` - Brand colors
- `astro.config.ts` - Build config, allowed hosts

## Deployment

GitHub Pages via GitHub Actions. Push to `main` → auto-deploys.

## CTAs

All pages should drive toward:
1. **Newsletter signup** → https://subscribe.skylarbpayne.com/
2. **Book a call** → Google Calendar appointment link

Every blog post should end with CTAs for both.

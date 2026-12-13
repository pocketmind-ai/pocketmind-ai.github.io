# PocketMind

Official site and blog for [PocketMind](https://pocketmind-ai.github.io), an early-access hybrid AI SOC assistant. GitHub Pages serves the committed files in `/docs` from the `main` branch. There is no server and no GitHub Actions workflow.

## Build

Requirements: Node.js 20 or newer, Python 3 with Pillow and fontTools (used only to rasterise favicons and social images from the mark).

```bash
npm install
npm run build
npm run check
```

`npm run build` reads `content/blog/*.md` and `src/`, writes a static site to `/docs` (including `/docs/.nojekyll`), and replaces whatever is already in `/docs`. Files in `static/` are copied into `/docs` on every build, including subfolders such as `static/media/` and the Google Search Console verification file. Commit `/docs` after a build. `npm run check` verifies internal links, required files, and banned phrases. The blog index paginates 12 posts per page and groups articles into vendor assistants, models and data handling, and SOC practice.

## Add an article

1. Add a Markdown file in `content/blog/`. Start the filename with a number or date so newer pieces can sort predictably (`06-your-slug.md`, or `2027-03-01-your-slug.md`).
2. Include this front matter:

```yaml
---
title: "Article title"
description: "Meta description, under 160 characters, with the query you want to rank for."
tags: [security, ai]
slug: your-slug
author: Nouman Shakeel
type: question
primary_query: "the question this page answers"
date_written: 2027-03-01
last_reviewed: 2027-03-01
canonical_url: ""
---
```

3. The page is published at `/blog/<slug>/`. The build adds the contents list, related posts, RSS item, sitemap URL, and `llms.txt` link.
4. Run `npm run build`, then `npm run check`, and commit `content/blog` and `docs`.

## GitHub Pages

In the repository settings, set Pages to deploy from the `main` branch, folder `/docs`. The site is then available at `https://pocketmind-ai.github.io`.

## Brand assets

`src/brand/mark-transparent.png` and `src/brand/mark-white-800.png` are the PocketMind mark. Use them as-is. Do not recolor them or place them on a dark tile. Favicons and Open Graph images are generated onto a white or light field.

The typeface is Schibsted Grotesk, licensed under the SIL Open Font License. The license is in `src/fonts/OFL.txt` and is copied next to the webfonts in the built site.

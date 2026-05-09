# Wind Fairy Tales

A bilingual fairy-tale reading site for Grimm, Andersen, and Arabian Nights stories.
Story bodies are stored as Markdown files under `content/`, while JSON files keep
route and catalog metadata only.

## V1 Scope

- 359 bilingual stories: 201 Grimm, 143 Andersen, and 15 Arabian Nights.
- Chinese is the default language; English is available from the top navigation switch.
- Text mode is implemented now. Illustrated and comic modes remain visible as future product directions.
- The visual direction is adapted from the Figma Community reference
  [Kids Stories Landing Page](https://www.figma.com/community/file/1547621783582357327/kids-stories-landing-page-website-designs-free-website-templates-web-design-inspiration):
  playful story-first typography, warm kid-friendly color blocks, and simple reading-focused navigation.

## Scripts

- `npm run data:fetch` downloads source texts, fetches matched Chinese Markdown files, regenerates the story index, and rebuilds the JSON index.
- `npm run data:bundle` rebuilds `content/fairy-tales.json` as an index from the source content files and story index.
- `npm run data:check` validates story counts, unique slugs, content files, source paths, and the JSON index.
- `npm run dev` starts the website.
- `npm run build` builds the Next.js app.

## Data Storage

- `content/fairy-tales.json` is the website index. It contains story metadata, counts, tags, modes, content paths, and source URLs, but no story body text.
- `content/source/andersen/*.md` keeps Andersen English source files from H.C. Andersen Center / SDU.
- `content/source/grimm/*.md` keeps GrimmStories English Markdown files with frontmatter.
- `content/source/arabian/*.md` keeps Arabian Nights English Markdown files from Project Gutenberg.
- `content/translations/zh/{grimm,andersen,arabian}/*.md` keeps the editable Chinese Markdown files with frontmatter.
- `content/stories.index.json` keeps the upstream catalog metadata and stable route fields.

After editing any `.txt`, `.md`, or `stories.index.json` file, run `npm run data:bundle` so the website index reflects the latest content.

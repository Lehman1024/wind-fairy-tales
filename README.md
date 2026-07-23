# Wind Fairy Tales

English / [简体中文](./README_CN.md)

Wind Fairy Tales is a bilingual fairy-tale reading site built with `Next.js 16 + TypeScript`. It collects Grimm, Andersen, and Arabian Nights stories, keeps Chinese as the default language, and lets readers switch to English from the top navigation.

Every story has a complete text reader and a picture-book presentation with bilingual scene text ranges and illustration assets.

## Features

- Chinese / English language switch.
- Story catalog grouped by Grimm, Andersen, and Arabian Nights.
- Picture-book rendering for curated stories, with bilingual scene text ranges and responsive illustration spreads.
- Local search across titles, sources, tags, and story metadata.
- Reading progress, recent reading history, back-to-top button, and day/night mode.
- Markdown-based story bodies, JSON metadata indexes, and TypeScript picture-book metadata.
- Static, database-free architecture suitable for Vercel deployment.

## Story Collection

| Collection | Count | Status |
| --- | ---: | --- |
| Grimm | 196 | Complete bilingual picture books |
| Andersen | 135 | Complete bilingual picture books |
| Arabian Nights | 15 | Complete bilingual picture books |
| Total | 346 | Chinese / English supported |

All published stories have completed picture-book metadata and artwork.

Picture-book illustrations are generated with ChatGPT Images 2.0.

## Data Sources And Notice

All story data comes from third-party sources and is not affiliated with this site. Please verify the service quality, copyright, license, attribution, and redistribution requirements of each source before public deployment or reuse.

| Collection | English Source | Chinese Source |
| --- | --- | --- |
| Grimm | [GrimmStories](https://www.grimmstories.com/en/grimm_fairy-tales/list) | [GrimmStories Chinese](https://www.grimmstories.com/zh/grimm_tonghua/list) |
| Andersen | [H.C. Andersen Center / SDU](https://andersen.sdu.dk/vaerk/hersholt/index_e.html) | [Yigushi Andersen](https://www.yigushi.com/baby/antusheng/) |
| Arabian Nights | [Project Gutenberg](https://www.gutenberg.org/ebooks/128) | [Yigushi Arabian Nights](https://www.yigushi.com/baby/yiqianlingyiye/) |

The application code is released under the MIT License. Third-party story text, translations, titles, and source-page content remain subject to their original rights and terms. The MIT License of this repository does not change the license status of third-party content.

## Tech Stack

- Framework: `Next.js App Router`
- Language: `TypeScript`
- Styling: global CSS variables and responsive CSS
- Icons: `lucide-react`
- Content: Markdown body files plus JSON metadata indexes
- Picture books: TypeScript scene metadata plus static WebP assets
- Runtime data: local files loaded at build time, no database required

## Project Structure

```text
wind-fairy-tales/
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ stories/[source]/[slug]/page.tsx
├─ components/
│  ├─ HomeCatalog.tsx
│  ├─ StoryReader.tsx
│  ├─ SiteChrome.tsx
│  ├─ documentMetadata.ts
│  ├─ languagePreference.ts
│  ├─ readingHistory.ts
│  └─ safeStorage.ts
├─ content/
│  ├─ fairy-tales.json
│  ├─ stories.index.json
│  ├─ source/{grimm,andersen,arabian}/*.md
│  └─ translations/zh/{grimm,andersen,arabian}/*.md
├─ lib/
│  ├─ arabianPictureBooks.ts
│  ├─ pictureBookMetadata/
│  ├─ pictureBooks.ts
│  └─ stories.ts
├─ public/
│  ├─ brand/
│  └─ picture-books/{source}/{slug}/scene-XX.webp
├─ scripts/
│  ├─ fetch-stories.mjs
│  ├─ build-fairy-tales-json.mjs
│  ├─ check-data.mjs
│  └─ check-picture-books.mjs
├─ .env.example
├─ LICENSE
├─ next.config.ts
├─ package.json
└─ README.md
```

## Content Workflow

Story bodies are stored independently under `content/source/*/*.md` and `content/translations/zh/*/*.md`. `content/fairy-tales.json` is an index only; it stores routes, titles, stats, tags, content paths, source URLs, and mode metadata, but no story body text.

After editing Markdown content or `content/stories.index.json`, run:

```bash
npm run data:bundle
npm run data:check
```

Picture-book stories use a separate layer:

- Final artwork lives under `public/picture-books/{source}/{slug}/scene-XX.webp`.
- Scene metadata lives in `lib/pictureBooks.ts`, `lib/arabianPictureBooks.ts`, and `lib/pictureBookMetadata/`.
- Each scene can define bilingual alt text, captions, and exact text ranges through `textRanges` or `textRangesByLanguage`.

After changing content or picture-book metadata, run:

```bash
npm run lint
npm run data:check
npm run build
```

## Environment Variables

These values are public display values and can be configured in Vercel. If a filing number is empty, the corresponding footer line is hidden. The ICP link defaults to `https://beian.miit.gov.cn/`; the public security link can be generated from the numeric record code or overridden with a full URL.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_ICP_RECORD` | No | ICP filing number |
| `NEXT_PUBLIC_ICP_RECORD_URL` | No | ICP filing link, defaults to `https://beian.miit.gov.cn/` |
| `NEXT_PUBLIC_PUBLIC_SECURITY_RECORD` | No | Public security filing number |
| `NEXT_PUBLIC_PUBLIC_SECURITY_RECORD_CODE` | No | Numeric public security record code used to build the filing link |
| `NEXT_PUBLIC_PUBLIC_SECURITY_RECORD_URL` | No | Full public security filing link override |
| `NEXT_PUBLIC_POLICE_RECORD` | No | Compatible alias for public security filing number |

See [.env.example](./.env.example).

## Development

Node.js v24 and npm v11 have been used for local verification.

```bash
npm install
npm run dev
```

Visit:

```text
http://localhost:3000
```

## Scripts

```bash
npm run dev          # Start local development
npm run lint         # Run TypeScript checks
npm run build        # Build production output
npm run start        # Start production server
npm run data:fetch   # Fetch and rebuild content files and indexes
npm run data:bundle  # Rebuild content/fairy-tales.json
npm run data:check   # Validate all content, picture-book metadata, and assets
```

## Deployment

### Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Select `Next.js` as the framework preset.
4. Use `npm install` as the install command.
5. Use `npm run build` as the build command.
6. Configure `NEXT_PUBLIC_ICP_RECORD`, `NEXT_PUBLIC_PUBLIC_SECURITY_RECORD`, and optional filing URL variables if filing links should be shown in the footer.

### Self Hosting

```bash
npm install
npm run build
npm run start
```

For production self hosting, you can keep the process alive with `PM2` or `systemd`, then route traffic through `Nginx` or a CDN.

## Roadmap

- Complete: bilingual reading, search, categories, recent reading, day/night mode, and picture-book presentation for every published story.

## License

The application code is licensed under the [MIT License](./LICENSE).

Third-party story content is not covered by this repository's MIT License. See [Data Sources And Notice](#data-sources-and-notice).

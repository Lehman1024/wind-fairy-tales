<!--
 * Tracks autonomous picture-book conversion progress, verification status, and recovery notes.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/21 13:36
-->

# Picture Book Progress

## Current Stage

Batch continuation in progress. Latest completed story: `grimm/the_poor_millers_boy_and_the_cat`.

Remaining without picture-book metadata after the latest completion: 253 active stories total (`grimm`: 95, `andersen`: 143, `arabian`: 15). `grimm/hansel_and_gretel`, `grimm/the_elves`, `grimm/godfather_death`, `grimm/snow-white`, `grimm/rumpelstiltskin`, and `grimm/frederick_and_catherine` remain intentionally skipped until their bilingual source mismatches are corrected. The next implementation target is `grimm/the_two_travellers`, confirmed by the 2026/07/05 16:35 queue audit as the next active story without picture-book metadata.

The current loop is:

1. Pick the next story without picture-book metadata.
2. Plan story scenes before image generation.
3. Generate consistent chibi cel-style illustrations with ImageGen.
4. Add scene metadata, image assets, and text ranges.
5. Run build and browser verification before moving to the next story.
6. If one story needs more than 5 repair attempts, record it here and skip forward.

## Startup Confirmations

| Time | Event | Result |
| --- | --- | --- |
| 2026/07/03 03:38 | Autonomous continuation started from `PROGRESS.md`. | Confirmed latest completed story is `grimm/the_singing_springing_lark`; active target remains `grimm/the_goose_girl`; recorded remaining total is 271 active stories. |
| 2026/07/03 03:38 | Sub-agent split started. | Launched read-only explorer agents for remaining-story order, picture-book metadata schema, and validation workflow. Main thread owns all local edits and verification. |
| 2026/07/03 03:38 | ImageGen availability check. | No built-in `image_gen` tool is exposed in this session, no `OPENAI_API_KEY` is set for the `$imagegen` CLI fallback, and no existing `the_goose_girl`/Falada generated assets were found under the project or `.codex` generated-image paths. Image creation is blocked until an ImageGen execution channel is available. |
| 2026/07/03 03:38 | Queue explorer completed. | Verified the authoritative remaining queue still matches this file: 271 active stories remain (`grimm`: 113, `andersen`: 143, `arabian`: 15), excluding the six intentional source-mismatch skips. Next 10 active targets are `grimm/the_goose_girl`, `grimm/the_young_giant`, `grimm/the_gnome`, `grimm/the_king_of_the_golden_mountain`, `grimm/the_raven`, `grimm/the_peasants_wise_daughter`, `grimm/old_hildebrand`, `grimm/the_three_little_birds`, `grimm/the_water_of_life`, and `grimm/doctor_know-all`. |
| 2026/07/03 03:38 | Metadata schema explorer completed. | Confirmed picture-book metadata belongs in `lib/pictureBooks.ts`, not `content/fairy-tales.json`; `grimm/the_goose_girl` requires `textRangesByLanguage`, 12 `scene-NN.webp` assets under `public/picture-books/grimm/the_goose_girl/`, and final assets should match the existing 1448 x 1086 WebP convention. |
| 2026/07/03 03:38 | Validation explorer completed. | Per-story gate is `npm run lint`, `npm run data:check`, `npm run build`, fresh `next start -p 3001`, then `python tmp\verify-picture-book.py --source grimm --slug the_goose_girl --scenes 12`; always stop stale port 3001 listeners first. |
| 2026/07/03 03:38 | Baseline data validation. | `npm run data:check` passed before new story connection: JSON remains a valid index for 359 complete bilingual stories. |
| 2026/07/03 03:45 | ImageGen availability recheck. | Tool discovery still does not expose a built-in `image_gen` tool, `OPENAI_API_KEY` is still missing for the `$imagegen` CLI fallback, and no generated `the_goose_girl` assets are present. This is the second consecutive goal turn with the same image-generation blocker; keep the goal active and retry before marking the overall goal blocked. |
| 2026/07/03 03:45 | Continuation validation. | `npm run data:check` and `npm run lint` both passed; `PROGRESS.md` remains LF-only UTF-8 without replacement characters; `public/picture-books/grimm/the_goose_girl/` is still absent, so no missing-image metadata was connected. |
| 2026/07/03 03:47 | Strict blocked audit. | Third consecutive goal turn with the same blocker: tool discovery still exposes no built-in `image_gen`, `OPENAI_API_KEY` is still missing for `$imagegen` CLI fallback, `.codex` has no `the_goose_girl`/Falada generated assets, and `public/picture-books/grimm/the_goose_girl/` does not exist. The story cannot be generated, connected, or verified without an ImageGen execution channel, so the thread goal is being marked blocked. |
| 2026/07/03 03:49 | Resumed blocked-goal audit started. | The blocked goal was resumed, so the blocked audit counter restarts. Current evidence still shows no built-in `image_gen` tool, no `OPENAI_API_KEY`, no `.codex` `the_goose_girl`/Falada generated assets, and no `public/picture-books/grimm/the_goose_girl/` directory. This is resumed-run blocker occurrence 1 of 3. |
| 2026/07/03 03:49 | Resumed validation. | `npm run data:check` and `npm run lint` both passed; `PROGRESS.md` remains LF-only UTF-8 without replacement characters; `lib/pictureBooks.ts` still has no `grimm/the_goose_girl` entry, so missing assets are not referenced. |
| 2026/07/03 04:07 | Resumed ImageGen-capable run started from `PROGRESS.md`. | Confirmed active target `grimm/the_goose_girl`, 12 planned scenes, and 271 active stories remaining. The built-in `image_gen` tool is available in this session, so generation can resume without CLI fallback. |
| 2026/07/03 04:07 | Sub-agent split restarted. | Launched queue audit agent `019f2706-70d9-7e50-bf80-77c8ee122fee`, pipeline audit agent `019f2706-9a9b-72f2-b6f3-40885ed3c425`, and metadata draft worker `019f2706-ec6c-7ec2-b381-05136d8daa56`. Main thread owns ImageGen, final asset selection, `lib/pictureBooks.ts`, and validation. |
| 2026/07/03 04:14 | `grimm/the_goose_girl` image generation started. | Scene 1 candidate was usable; the first Scene 2 candidate was rejected for overly detailed generic-painted drift and regenerated with stricter thick-line flat-cel constraints. |
| 2026/07/03 04:15 | Sub-agent results received. | Pipeline audit reconfirmed 1448 x 1086 WebP final assets, `lib/pictureBooks.ts` metadata, stale-port cleanup before verification, and UTF-8-safe edits for Chinese strings. Queue audit identified the next 12 active targets after `grimm/the_goose_girl`; metadata worker created `tmp/goose-girl-picturebook-metadata-draft.ts` with exact zh/en text reconstruction. |
| 2026/07/03 05:05 | `grimm/the_goose_girl` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_goose_girl/scene-01.webp` through `scene-12.webp` at 1448 x 1086. Rejected candidates: Scene 2 first pass for generic-painted drift, Scene 7 first pass for prince-like Conrad, and Scene 12 first pass for overly ornate/tall anime drift. |
| 2026/07/03 05:07 | `grimm/the_goose_girl` metadata connected. | Added the 12-scene `lib/pictureBooks.ts` entry using `textRangesByLanguage`, preserving the English iron-oven confession and Chinese direct-confession split while keeping Falada and punishment imagery symbolic/offscreen. |
| 2026/07/03 05:10 | `grimm/the_goose_girl` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_goose_girl --scenes 12` all passed; zh/en desktop and mobile checks loaded 12 images, reconstructed full text, and found no overflow. |
| 2026/07/03 05:12 | `grimm/the_young_giant` started. | Scene plan added with 12 child-safe beats; metadata draft worker `019f2746-8332-7ac2-ae86-b71946565f12` launched with write scope limited to `tmp/young-giant-picturebook-metadata-draft.ts`. |
| 2026/07/03 06:04 | `grimm/the_young_giant` final image assets created and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_young_giant/scene-01.webp` through `scene-12.webp` at 1448 x 1086, rejected Scene 11 first pass for visible paper marks and Scene 12 first pass for punctuation-like symbols, then added the 12-scene `lib/pictureBooks.ts` entry with final image-aligned `textRangesByLanguage`. |
| 2026/07/03 06:08 | `grimm/the_young_giant` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_young_giant --scenes 12` all passed; zh/en desktop and mobile checks loaded 12 images, reconstructed full text, and found no overflow. |
| 2026/07/03 06:12 | `grimm/the_gnome` started locally. | Metadata worker `019f2789-646d-7570-b213-6081d778f656` hit the external usage limit before producing a draft, so the main thread is continuing locally; no project files were produced by that worker. |
| 2026/07/03 12:58 | `grimm/the_gnome` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_gnome/scene-01.webp` through `scene-09.webp` at 1448 x 1086. Rejected candidates: Scene 4 first pass for question-mark symbols, Scene 6 first pass for ornate/dense treasure-and-sword drift, and Scene 8 first pass for visible music-note symbols. |
| 2026/07/03 13:01 | `grimm/the_gnome` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_gnome --scenes 9` all passed; zh/en desktop and mobile checks loaded 9 images, reconstructed full text, and found no overflow. |
| 2026/07/03 13:01 | `grimm/the_king_of_the_golden_mountain` started. | Queue audit refreshed remaining total to 268 active stories and selected this as the next target; planned 14 scenes with symbolic magic for the bargain, night trials, betrayal, magic inheritance, and final offscreen justice. |
| 2026/07/03 13:02 | `grimm/the_king_of_the_golden_mountain` metadata sidecar started. | Launched read-only explorer sub-agent `019f28ee-ca1f-7c12-9ac8-2324a3a2efc1` to draft exact bilingual `textRangesByLanguage`; main thread continues ImageGen and final integration. |
| 2026/07/03 13:46 | `grimm/the_king_of_the_golden_mountain` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_king_of_the_golden_mountain/scene-01.webp` through `scene-14.webp` at 1448 x 1086. Rejected candidates: Scene 2 first pass for arrow-like symbols, Scene 5 first pass for ornate/tall drift, and Scene 14 first pass for painterly ornate drift. |
| 2026/07/03 13:48 | `grimm/the_king_of_the_golden_mountain` metadata connected. | Added the 14-scene `lib/pictureBooks.ts` entry using exact bilingual `textRangesByLanguage`; the English final sentence is carried by Scene 14 because the runtime slicer cannot split one sentence between the symbolic justice and restoration beats. |
| 2026/07/03 13:54 | `grimm/the_king_of_the_golden_mountain` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_king_of_the_golden_mountain --scenes 14` all passed; zh/en desktop and mobile checks loaded 14 images, reconstructed full text, and found no overflow. |
| 2026/07/03 13:54 | `grimm/the_raven` started. | Queue audit refreshed remaining total to 267 active stories and selected this as the next target; planned 12 scenes with child-safe transformation, sleep-magic, friendly giants, symbolic robber conflict, and glass-mountain rescue. |
| 2026/07/03 14:54 | `grimm/the_raven` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_raven/scene-01.webp` through `scene-12.webp` at 1448 x 1086. Rejected candidates: Scene 1 first pass for ornate/tall drift, Scene 10 first and second passes for ornate/tall-anime drift, and Scene 12 first pass for ornate fantasy drift. |
| 2026/07/03 14:59 | `grimm/the_raven` metadata connected. | Added the 12-scene `lib/pictureBooks.ts` entry with exact bilingual `textRangesByLanguage`, preserving the repeated sleep-magic failures, giant-map quest, glass mountain, magic items, and wedding promise. |
| 2026/07/03 15:09 | `grimm/the_raven` repair attempt 1. | First production smoke passed zh desktop but failed en desktop full-text reconstruction by one inserted space before the source's final `* Then` sentence; adjusted Scene 11/12 English ranges so the asterisk sentence remains attached to the preceding sentence. |
| 2026/07/03 15:24 | `grimm/the_raven` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_raven --scenes 12` all passed after repair; zh/en desktop and mobile checks loaded 12 images, reconstructed full text, and found no overflow. |
| 2026/07/03 15:24 | `grimm/the_peasants_wise_daughter` started. | Queue audit refreshed remaining total to 266 active stories and selected this as the next target; source review and scene planning are in progress. |
| 2026/07/03 16:15 | `grimm/the_peasants_wise_daughter` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_peasants_wise_daughter/scene-01.webp` through `scene-08.webp` at 1448 x 1086. Rejected candidates: Scene 1 first pass for including the missing pestle, Scene 5 first pass for showing fish on dry land and second pass for wrong peasant gender, Scene 6 first pass for ornate/tall drift, and Scene 7 first pass for visible `Z` sleep letters. |
| 2026/07/03 16:22 | `grimm/the_peasants_wise_daughter` metadata connected. | Added the 8-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`, covering the golden mortar, prison warning, net riddle, foal dispute, dry-road fishing, sleep-magic plan, cottage reveal, and reconciliation. |
| 2026/07/03 16:45 | `grimm/the_peasants_wise_daughter` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_peasants_wise_daughter --scenes 8` all passed; zh/en desktop and mobile checks loaded 8 images, reconstructed full text, and found no overflow. |
| 2026/07/03 16:45 | `grimm/old_hildebrand` started. | Queue audit refreshed remaining total to 265 active stories and selected this as the next target; source review completed, and the adult deception beat will be rendered as a child-safe comic trick with no explicit romance. |
| 2026/07/04 00:45 | `grimm/old_hildebrand` continuation resumed. | Reconfirmed 265 active stories remain (`grimm`: 107, `andersen`: 143, `arabian`: 15), `grimm/old_hildebrand` still has no picture-book metadata, and `public/picture-books/grimm/old_hildebrand/` is absent. |
| 2026/07/04 00:45 | `grimm/old_hildebrand` sub-agent sidecar closed. | Metadata sidecar `019f29bb-8505-7792-b3e7-24a267e73aef` hit the external usage limit before producing a draft; main thread is continuing local range planning, ImageGen, integration, and verification. |
| 2026/07/04 13:01 | `grimm/old_hildebrand` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/old_hildebrand/scene-01.webp` through `scene-07.webp` at 1448 x 1086 and created `tmp/old_hildebrand-contact.webp`; adult deception and final chase are rendered as child-safe slapstick with no watercolor drift. |
| 2026/07/04 13:01 | `grimm/old_hildebrand` metadata connected. | Added the 7-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`, preserving the fake pilgrimage, egg-basket return, pancake-and-fiddle party, song reveal, and harmless slapstick chase. |
| 2026/07/04 13:05 | `grimm/old_hildebrand` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug old_hildebrand --scenes 7` all passed; zh/en desktop and mobile checks loaded 7 images, reconstructed full text, and found no overflow. |
| 2026/07/04 13:05 | `grimm/the_three_little_birds` started. | Queue audit refreshed remaining total to 264 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/04 13:45 | `grimm/the_three_little_birds` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_three_little_birds/scene-01.webp` through `scene-12.webp` at 1448 x 1086 and created `tmp/the_three_little_birds-contact.webp`. Rejected candidates: Scene 8 first pass for ornate fantasy drift and Scene 12 first pass for tall/ornate palace drift. |
| 2026/07/04 13:45 | `grimm/the_three_little_birds` metadata connected. | Added the 12-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`, covering the Keuterberg marriages, three river rescues, sibling quests, caged-bird revelation, queen's healing, and offscreen justice scroll. |
| 2026/07/04 13:53 | `grimm/the_three_little_birds` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_three_little_birds --scenes 12` all passed; zh/en desktop and mobile checks loaded 12 images, reconstructed full text, and found no overflow. |
| 2026/07/04 13:53 | `grimm/the_water_of_life` started. | Queue audit refreshed remaining total to 263 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/04 14:44 | `grimm/the_water_of_life` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_water_of_life/scene-01.webp` through `scene-14.webp` at 1448 x 1086 and created `tmp/the_water_of_life-contact.webp`. Rejected candidates: Scene 13 first pass for tall/ornate palace drift. |
| 2026/07/04 14:44 | `grimm/the_water_of_life` metadata connected. | Added the 14-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`, covering the sick king, dwarf tests, enchanted castle, water of life, brother betrayal, forest escape, golden road, and final reconciliation. |
| 2026/07/04 14:58 | `grimm/the_water_of_life` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_water_of_life --scenes 14` all passed; zh/en desktop and mobile checks loaded 14 images, reconstructed full text, and found no overflow. |
| 2026/07/04 14:58 | `grimm/doctor_know-all` started. | Queue audit refreshed remaining total to 262 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/04 15:32 | `grimm/doctor_know-all` final image assets created. | Copied accepted ImageGen candidates into `public/picture-books/grimm/doctor_know-all/scene-01.webp` through `scene-06.webp` at 1448 x 1086 and created `tmp/doctor_know-all-contact.webp`. Rejected candidates: Scene 3 first pass and Scene 4 first pass for comic-symbol clutter. |
| 2026/07/04 15:32 | `grimm/doctor_know-all` metadata connected. | Added the 6-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`, covering Crabb's doctor costume, the stolen-money errand, banquet misunderstandings, crab dish, servant confession, stove reveal, and recovered money. |
| 2026/07/04 15:50 | `grimm/doctor_know-all` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug doctor_know-all --scenes 6` all passed; zh/en desktop and mobile checks loaded 6 images, reconstructed full text, and found no overflow. |
| 2026/07/04 15:50 | `grimm/the_spirit_in_the_bottle` started. | Queue audit refreshed remaining total to 261 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/04 21:08 | `grimm/the_spirit_in_the_bottle` source review completed. | Planned 9 child-safe scenes with language-specific text ranges for the English 6-paragraph source and the Chinese 44-paragraph translation; the bottle spirit will be rendered as a comic blue-green chibi magic figure with no horror or neck-breaking imagery. |
| 2026/07/04 21:08 | Upcoming-story sidecar results recorded. | Explorer `019f2c24-caae-7452-a439-8c8081f0ecdd` completed a read-only brief for `grimm/the_devils_sooty_brother`; explorer `019f2c24-f61a-70d2-b663-a5dded2ab04e` hit the external usage limit before briefing `grimm/bearskin` and `grimm/the_willow-wren_and_the_bear`, so the main thread will continue locally when those stories come up. |
| 2026/07/04 21:33 | `grimm/the_spirit_in_the_bottle` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_spirit_in_the_bottle/scene-01.webp` through `scene-09.webp` at 1448 x 1086 and created `tmp/the_spirit_in_the_bottle-contact.webp`; rejected the first Scene 8 candidate for visible comic punctuation marks, then added the 9-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/04 21:35 | `grimm/the_spirit_in_the_bottle` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_spirit_in_the_bottle --scenes 9` all passed; zh/en desktop and mobile checks loaded 9 images, reconstructed full text, and found no overflow. |
| 2026/07/04 21:35 | `grimm/the_devils_sooty_brother` started. | Queue audit refreshed remaining total to 260 active stories and selected this as the next target; sidecar source review recommends 8 scenes with a warm magical kitchen treatment and no horror imagery. |
| 2026/07/04 22:03 | `grimm/the_devils_sooty_brother` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_devils_sooty_brother/scene-01.webp` through `scene-08.webp` at 1448 x 1086 and created `tmp/the_devils_sooty_brother-contact.webp`; rejected the first Scene 8 candidate for ornate/tall palace drift, then added the 8-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/04 22:09 | `grimm/the_devils_sooty_brother` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_devils_sooty_brother --scenes 8` all passed; zh/en desktop and mobile checks loaded 8 images, reconstructed full text, and found no overflow. |
| 2026/07/04 22:09 | `grimm/bearskin` started. | Queue audit refreshed remaining total to 259 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/04 22:11 | `grimm/bearskin` source review completed. | Planned 12 child-safe scenes; war, gun, bear death, demonic bargain, grimy appearance, arranged marriage pressure, sister suicide, and soul-claiming will be preserved in source text but rendered as non-graphic symbols, comedy, offscreen exits, and warm fairy-tale staging. |
| 2026/07/04 23:10 | `grimm/bearskin` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/bearskin/scene-01.webp` through `scene-12.webp` at 1448 x 1086 and created `tmp/bearskin-contact.webp`; rejected Scene 8 first pass for tall/harsh teasing drift, Scene 10 first and second passes for tall/ornate drift, and Scene 11 first pass for tall/detailed interior drift, then added the 12-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/04 23:19 | `grimm/bearskin` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug bearskin --scenes 12` all passed; zh/en desktop and mobile checks loaded 12 images, reconstructed full text, and found no overflow. |
| 2026/07/04 23:19 | `grimm/the_willow-wren_and_the_bear` started. | Queue audit refreshed remaining total to 258 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/04 23:24 | `grimm/the_willow-wren_and_the_bear` source review completed. | Planned 7 child-safe scenes; insults, bloody-war wording, stings, fleeing animals, and threats to the bear will be preserved in source text but rendered as comic forest pageantry, tickle-like hornet action, and a harmless apology feast. |
| 2026/07/04 23:51 | `grimm/the_willow-wren_and_the_bear` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_willow-wren_and_the_bear/scene-01.webp` through `scene-07.webp` at 1448 x 1086 and created `tmp/the_willow-wren_and_the_bear-contact.webp`; added the 7-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/05 12:52 | `grimm/the_willow-wren_and_the_bear` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_willow-wren_and_the_bear --scenes 7` all passed; zh/en desktop and mobile checks loaded 7 images, reconstructed full text, and found no overflow. |
| 2026/07/05 12:52 | `grimm/sweet_porridge` started. | Queue audit refreshed remaining total to 257 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/05 12:52 | `grimm/sweet_porridge` source review completed. | Planned 4 child-safe scenes for the magic porridge pot; the overflowing town will be rendered as soft creamy porridge comedy with no fear, drowning, or disaster imagery. |
| 2026/07/05 13:19 | `grimm/sweet_porridge` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/sweet_porridge/scene-01.webp` through `scene-04.webp` at 1448 x 1086 and created `tmp/sweet_porridge-contact.webp`; rejected the first Scene 3 candidate for an unwanted anthropomorphic pot face, then added the 4-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/05 13:35 | `grimm/sweet_porridge` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug sweet_porridge --scenes 4` all passed; zh/en desktop and mobile checks loaded 4 images, reconstructed full text, and found no overflow. |
| 2026/07/05 13:35 | `grimm/wise_folks` started. | Queue audit refreshed remaining total to 256 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/05 13:42 | `grimm/wise_folks` source review completed. | Planned 8 child-safe comic-farce scenes; domestic beating threats and deception will be preserved in source text but rendered as harmless slapstick, lowered walking-stick props, exaggerated misunderstandings, and no physical punishment. |
| 2026/07/05 14:20 | `grimm/wise_folks` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/wise_folks/scene-01.webp` through `scene-08.webp` at 1448 x 1086 and created `tmp/wise_folks-contact.webp`; added the 8-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/05 14:37 | `grimm/wise_folks` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug wise_folks --scenes 8` all passed; zh/en desktop and mobile checks loaded 8 images, reconstructed full text, and found no overflow. |
| 2026/07/05 14:37 | `grimm/stories_about_snakes` started. | Queue audit refreshed remaining total to 255 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/05 14:47 | `grimm/stories_about_snakes` source review completed. | Planned 5 child-safe scenes with language-specific ranges; English has three snake stories while Chinese has two toad-worded stories, so visuals will use friendly small green wall-creatures and the final scene will bridge the English third mini-story without breaking Chinese full-text reconstruction. |
| 2026/07/05 15:31 | `grimm/stories_about_snakes` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/stories_about_snakes/scene-01.webp` through `scene-05.webp` at 1448 x 1086 and created `tmp/stories_about_snakes-contact.webp`; rejected Scene 1 first pass for wrong child gender, Scene 4 first pass for humanoid creature drift, and Scene 5 first pass for painterly/tall drift, then added the 5-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/05 15:55 | `grimm/stories_about_snakes` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug stories_about_snakes --scenes 5` all passed; zh/en desktop and mobile checks loaded 5 images, reconstructed full text, and found no overflow. |
| 2026/07/05 15:55 | `grimm/the_poor_millers_boy_and_the_cat` started. | Queue audit refreshed remaining total to 254 active stories and selected this as the next target; source review and scene planning are next. |
| 2026/07/05 16:06 | Sub-agent queue preflight dispatched. | Explorer `Newton` is reviewing the next five Grimm targets after `grimm/the_poor_millers_boy_and_the_cat` for bilingual mismatch, child-safety risks, and scene-count planning while the main loop continues this story. |
| 2026/07/05 16:06 | `grimm/the_poor_millers_boy_and_the_cat` source review completed. | Planned 10 child-safe scenes; the cat/princess transformation remains warm and magical, the unfair treatment of Hans is rendered as mild social exclusion rather than cruelty, and the blind/lame horses are shown gently without distress. |
| 2026/07/05 16:32 | `grimm/the_poor_millers_boy_and_the_cat` assets and metadata connected. | Copied accepted ImageGen candidates into `public/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-01.webp` through `scene-10.webp` at 1448 x 1086 and created `tmp/the_poor_millers_boy_and_the_cat-contact.webp`; added the 10-scene `lib/pictureBooks.ts` entry with bilingual `textRangesByLanguage`. |
| 2026/07/05 16:35 | `grimm/the_poor_millers_boy_and_the_cat` verification passed. | `npm run lint`, `npm run data:check`, `npm run build`, and `python tmp\verify-picture-book.py --source grimm --slug the_poor_millers_boy_and_the_cat --scenes 10` all passed; zh/en desktop and mobile checks loaded 10 images, reconstructed full text, and found no overflow. |
| 2026/07/05 16:35 | Sub-agent queue preflight completed. | Explorer `Newton` confirmed no metadata for `grimm/the_two_travellers`, `grimm/hans_the_hedgehog`, `grimm/the_shroud`, `grimm/the_jew_among_thorns`, and `grimm/the_skilful_huntsman`; it flagged `the_jew_among_thorns` as high-sensitivity and recommended treating it as a non-ethnic miser adaptation when reached. |
| 2026/07/05 16:35 | `grimm/the_two_travellers` started. | Queue audit refreshed remaining total to 253 active stories and selected this as the next target; source review and scene planning are next, with preflight warnings for eye injury, gallows, starvation, and animal repayment scenes requiring symbolic child-safe staging. |
| 2026/07/05 16:38 | `grimm/the_two_travellers` source review completed. | Planned 10 scenes across 24 aligned English and Chinese paragraphs; eye injury, gallows, crows, and final punishment will be represented only through bandages, dew, distant silhouettes, regret, and forest departure, with no gore or graphic death. |

## Completed Stories

| Story | Scenes | Verification |
| --- | ---: | --- |
| `grimm/the_golden_key` | 3 | Passed layout, image loading, integrated text, desktop/mobile checks |
| `grimm/the_wolf_and_the_seven_little_goats` | 6 | Passed layout, image loading, integrated text, desktop/mobile checks |
| `grimm/the_frog_king_or_iron_henry` | 8 | Passed build, image loading, integrated text, desktop/mobile checks |
| `grimm/cat_and_mouse_in_partnership` | 5 | Passed build, image loading, integrated text, desktop/mobile checks |
| `grimm/our_ladys_child` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was` | 16 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/faithful_john` | 14 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_good_bargain` | 7 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_wonderful_musician` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_twelve_brothers` | 10 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_pack_of_ragamuffins` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_brother_and_sister` | 12 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/rapunzel` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_three_little_men_in_the_wood` | 10 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_three_spinners` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_three_snake-leaves` | 6 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_white_snake` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_straw_the_coal_and_the_bean` | 4 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_fisherman_and_his_wife` | 10 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_gallant_tailor` | 13 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/aschenputtel` | 12 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_riddle` | 6 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_mouse_the_bird_and_the_sausage` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/mother_hulda` | 7 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_seven_ravens` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/little_red_cap` | 10 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_bremen_town_musicians` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_singing_bone` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_devil_with_the_three_golden_hairs` | 13 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_louse_and_the_flea` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_girl_without_hands` | 14 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/clever_hans` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_three_languages` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/clever_else` | 7 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_tailor_in_heaven` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_table_the_ass_and_the_stick` | 16 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/tom_thumb` | 10 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_wedding_of_mrs_fox` | 7 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_robber_bridegroom` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/herr_korbes` | 4 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_godfather` | 5 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/frau_trude` | 4 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/thumbling_as_journeyman` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/fitchers_bird` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_almond_tree` | 12 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/old_sultan` | 6 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_six_swans` | 11 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/sleeping_beauty` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/fundevogel_bird-foundling` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/king_thrusbeard` | 11 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_knapsack_the_hat_and_the_horn` | 14 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/roland` | 10 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_dog_and_the_sparrow` | 8 | Passed build, image loading, integrated zh/en text, desktop/mobile checks |
| `grimm/the_golden_bird` | 12 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_two_brothers` | 20 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 20 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_little_peasant` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_queen_bee` | 6 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_feathers` | 6 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_golden_goose` | 7 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 7 image-load checks, and desktop/mobile overflow checks |
| `grimm/all-kinds-of-fur_allerleirauh` | 10 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 10 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_rabbits_bride` | 4 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_twelve_huntsmen` | 6 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/jorinda_and_joringel` | 6 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_children_of_fortune` | 5 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 5 image-load checks, and desktop/mobile overflow checks |
| `grimm/six_soldiers_of_fortune` | 6 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_wolf_and_the_man` | 4 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_wolf_and_the_fox` | 4 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/gossip_wolf_and_the_fox` | 4 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_fox_and_the_cat` | 3 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 3 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_pink` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/clever_grethel` | 6 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_old_man_and_his_grandson` | 4 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_water-nix` | 5 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 5 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_death_of_the_little_hen` | 7 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 7 image-load checks, and desktop/mobile overflow checks |
| `grimm/brother_lustig` | 11 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 11 image-load checks, and desktop/mobile overflow checks |
| `grimm/gambling_hansel` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/hans_in_luck` | 10 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 10 image-load checks, and desktop/mobile overflow checks |
| `grimm/hans_married` | 4 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_gold-children` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_fox_and_the_geese` | 3 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 3 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_poor_man_and_the_rich_man` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_singing_springing_lark` | 12 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_goose_girl` | 12 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_young_giant` | 12 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_gnome` | 9 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 9 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_king_of_the_golden_mountain` | 14 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 14 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_raven` | 12 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_peasants_wise_daughter` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/old_hildebrand` | 7 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 7 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_little_birds` | 12 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_water_of_life` | 14 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 14 image-load checks, and desktop/mobile overflow checks |
| `grimm/doctor_know-all` | 6 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_spirit_in_the_bottle` | 9 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 9 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_devils_sooty_brother` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/bearskin` | 12 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_willow-wren_and_the_bear` | 7 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 7 image-load checks, and desktop/mobile overflow checks |
| `grimm/sweet_porridge` | 4 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/wise_folks` | 8 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/stories_about_snakes` | 5 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 5 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_poor_millers_boy_and_the_cat` | 10 | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 10 image-load checks, and desktop/mobile overflow checks |

## In Progress

| Story | Planned Scenes | Repair Attempts | Status |
| --- | ---: | ---: | --- |
| `grimm/the_two_travellers` | 10 | 0 | Source review complete; ImageGen scene generation pending. |

## Scene Plan: `grimm/the_two_travellers`

1. A cheerful chibi tailor and a grumpy shoemaker meet on the road, trade a harmless teasing song, share a drink, and decide to travel together.
2. The tailor finds work and shares his earnings, then the two travellers debate bread for the long or short forest road beneath an oak.
3. In the silent forest, hunger and unfairness grow; the cruel bargain is shown symbolically with the tailor sitting weakly with bandaged eyes and a bread piece, with no blade or injury shown.
4. Near dawn outside the forest, magical dew restores the tailor's sight; gallows imagery stays as far-off symbolic wooden silhouettes behind mist and sunrise.
5. The grateful tailor spares a foal, a stork, ducklings, and bees, then reaches the city and becomes court tailor.
6. The shoemaker falsely boasts for him, but the ducks repay kindness by retrieving the lost golden crown from the pond.
7. The bees repay kindness by building a tiny wax model of the royal palace, sweet and white as snow.
8. The grown horse repays kindness by circling the castle courtyard and bringing up a sparkling crystal fountain.
9. The stork repays kindness by bringing a baby prince to the royal family; the tailor receives a joyful reward.
10. The tailor celebrates a gentle wedding festival while the shoemaker is banished toward the forest in a regretful, non-graphic scene.

## Scene Plan: `grimm/the_poor_millers_boy_and_the_cat`

1. The old miller announces the horse challenge to three apprentices beside the warm mill hearth, while humble Hans stands apart.
2. The two apprentices abandon sleeping Hans in a cave; at sunrise he climbs out into the forest and meets a kind little tabby cat.
3. The tabby cat leads Hans into an enchanted cat castle where cheerful cat servants play dinner music and prepare his bed.
4. Hans faithfully chops wood each day with silver tools while the tabby cat and cat servants watch approvingly.
5. Hans mows and dries the meadow with a silver scythe and golden whetstone, then asks politely whether his reward is ready.
6. With silver lumber and tools Hans builds a small house, and the cat reveals twelve shining horses inside.
7. Hans returns to the mill in his old too-small smock; the other apprentices show one blind horse and one lame horse while mocking him.
8. After Hans sleeps on straw in the goose-house, a splendid coach with six bright horses arrives and the tabby cat is revealed as a princess.
9. Servants wash and dress Hans in fine garments; the princess presents the seventh horse and leads faithful Hans into the coach.
10. The little silver house has become a gold-and-silver palace, where Hans and the princess celebrate a gentle happily-ever-after.

## Scene Plan: `grimm/stories_about_snakes`

1. A little child shares milk and bread in the yard with a friendly small green creature from a wall crevice, singing a gentle invitation.
2. The grateful creature brings bright stones, pearls, and golden playthings, while the child gently taps its head with a spoon to invite it to eat crumbs too.
3. The mother misunderstands and rushes out with a log; the friendship ends in a symbolic, non-graphic scene of regret, an empty dish, and a fading garland.
4. In the second tale, an orphan girl spreads a blue silk handkerchief by the town wall, and the small creature leaves a delicate golden crown on it.
5. The girl takes the crown and the little creature grieves beside the wall; a small background vignette shows the English-only third tale's child and snake calling to each other.

## Scene Plan: `grimm/wise_folks`

1. Hans leaves home for three days with his hazel walking stick, warning Trina about selling the three cows for two hundred thalers, with the stick staged only as a walking prop.
2. The cattle-dealer takes two cows away and leaves the smallest cow as a supposed pledge, while Trina proudly thinks she has managed cleverly.
3. Hans returns, learns there is no money, lowers the stick without striking, and decides to search the road for people even less wise.
4. On the highway, Hans meets a woman standing upright in an ox wagon and pretends he has fallen from heaven, while she asks about her late husband.
5. The woman fetches her money purse and gives it to Hans to carry to heaven, thanking him for the absurd favor.
6. The woman's son hears the story, saddles his horse, and rides off to find the supposed messenger from heaven.
7. The son finds Hans under a willow tree, asks after the heavenly messenger, and lends Hans his horse to chase him down.
8. Hans rides home with the horse and money, puts the horse beside the remaining cow, and tells Trina she is spared because he found two even sillier people.

## Scene Plan: `grimm/sweet_porridge`

1. A poor but kind little girl and her mother sit in a humble cottage with an empty table, and the girl walks into the forest where an old woman gives her a little magic pot.
2. The girl brings the pot home, says the magic cooking words, and she and her mother happily eat sweet porridge together.
3. While the girl is away, the mother starts the pot but forgets the stopping words; porridge gently bubbles over the pot, filling the kitchen and street like a soft comic wave.
4. The girl returns just in time, says the stopping words, the pot rests, and townspeople happily eat paths through the harmless sweet porridge.

## Scene Plan: `grimm/the_willow-wren_and_the_bear`

1. The bear and wolf walk through the summer forest, hear the tiny willow-wren singing, and learn that the bird is treated like the king of birds.
2. The willow-wren king and queen feed their nestlings, but the impatient bear later peeps into the nest and rudely insults the little birds.
3. The angry nestlings refuse to eat until the insult is answered; the willow-wren parents announce a comic forest challenge and summon birds, insects, and four-footed animals.
4. A clever gnat spies under a leaf while the bear appoints the fox as general and the fox explains the tail signal.
5. The animal and bird armies gather in a noisy but playful meadow battle, and the hornet tickles the fox's tail until the tail drops.
6. The four-footed animals flee when they see the fox's tail go down, and the willow-wrens return home victorious.
7. The bear comes to the nest to apologize, the nestlings accept, and the willow-wren family finally eats and celebrates together.

## Scene Plan: `grimm/bearskin`

1. A brave young soldier is dismissed after peace, loses his home, and is turned away by hard-hearted brothers before walking sadly into the wide world.
2. On the lonely heath beneath a circle of trees, a green-coated stranger tests the soldier's courage with a large bear, shown as a harmless magical challenge with no wound detail.
3. The stranger gives the soldier the magic green coat and bear-skin cloak, and explains the seven-year bargain with endless pocket money.
4. Bearskin wanders through the world as his hair and cloak grow shaggy, giving money to the poor and finally persuading an innkeeper to give him a hidden room.
5. In the inn, Bearskin hears a grieving old man, gently calms him, pays the inn debt, and gives him a full purse of gold.
6. The grateful old man brings Bearskin to his daughters; the two older sisters recoil, while the youngest sees his kindness and agrees to keep her father's promise.
7. Bearskin breaks a ring in two, gives one half to the youngest daughter, and leaves for three more years of wandering.
8. The young bride wears black and endures her sisters' mocking while Bearskin travels on, doing good and giving generously to the poor.
9. On the final day, Bearskin returns to the heath, makes the green-coated stranger wash and comb him, and becomes a handsome clean soldier again.
10. Clean Bearskin arrives in a carriage at his bride's house; no one recognizes him, the older sisters flatter him, and the faithful bride sits quietly in black.
11. Alone with the bride, Bearskin drops his half-ring into the cup, she matches it with her own half, and the couple recognizes each other joyfully.
12. The jealous sisters storm out in anger, and later the green-coated stranger knocks at the door with a symbolic shadow swirl, with all punishment kept offscreen.

## Scene Plan: `grimm/the_devils_sooty_brother`

1. A hungry discharged soldier meets a small mischievous devil in the forest and agrees to seven years of underground service.
2. In a warm magical underground kitchen, Hans tends fires, kettles, and sweeping chores while remembering the forbidden doors.
3. Hans peeks into three kettles and sees grumpy former military superiors as comic steam-bath silhouettes, with no pain or horror.
4. Seven years pass; the devil checks the kitchen, gives Hans sweepings in a knapsack, and teaches him the strange answer to give outside.
5. Back in the forest, the sweepings turn into gold, and soot-smudged Hans is admitted to an inn after showing the treasure.
6. The landlord steals the gold while Hans sleeps; Hans returns to the devil, is cleaned up, and receives a refilled sack.
7. Hans confronts the landlord, who returns the stolen money with extra in a safe comic comeuppance.
8. Hans becomes a traveling musician, plays before the king, marries the willing younger princess, and later inherits the kingdom.

## Scene Plan: `grimm/the_spirit_in_the_bottle`

1. The poor woodcutter saves money for his only son's education, the son studies diligently, and he returns home when the savings run out.
2. Father and son borrow a neighbor's ax, enter the forest at daybreak, and pause for their noon meal while the student cheerfully wanders toward birds' nests.
3. Beneath an enormous old oak, the student hears a muffled voice, digs among the roots, and finds a glass bottle with a tiny frog-shaped spirit inside.
4. The released spirit grows into a huge comic figure and threatens the student, who calmly asks it to prove it can fit back into the bottle and corks it safely.
5. The spirit pleads from the bottle and promises treasure; the student takes a cautious second chance, releases it again, and receives a two-ended healing-and-silver bandage.
6. The student tests the gift on a scratched tree, healing the bark, then thanks the spirit and returns to his father.
7. The father scolds the student for wandering; the student rubs the borrowed ax, tries to chop a tree, and accidentally bends the silver-softened edge.
8. Back home, the father sends the damaged ax to be sold; the goldsmith weighs the silver ax and pays most of its four-hundred-taler value.
9. The student repays the neighbor double, gives his father money for a comfortable life, returns to university, and becomes a famous doctor with the magic bandage.

## Scene Plan: `grimm/doctor_know-all`

1. Poor peasant Crabb sells a cart of wood to a doctor, watches the fine meal, and receives comic instructions with a rooster book, new clothes, and a blank house sign for becoming Doctor Know-all.
2. A rich lord whose money is stolen arrives by carriage, asks for Doctor Know-all, and takes Crabb and his wife Grethe to the castle feast.
3. At the banquet table, Crabb nudges Grethe and counts the first, second, and third dishes while three guilty servants panic, thinking he is counting thieves.
4. The fourth servant brings a covered dish with a crab beneath it; Crabb sighs over his own name, and the lord mistakenly believes he has guessed the secret.
5. Outside the hall, four worried servants confess the hidden money and lead Crabb to it; he returns to the table pretending to search in his rooster book.
6. The fifth servant hiding in the stove hears Crabb say he knows someone is there, leaps out in slapstick terror, and Doctor Know-all reveals the money's hiding place without naming the thieves.

## Scene Plan: `grimm/the_water_of_life`

1. The sick king rests in a warm palace room while his three sons weep in the garden and an old man tells them about the hard-to-find water of life.
2. The eldest and second princes rudely ignore the roadside dwarf and are trapped by narrowing magical mountain walls, shown as comic stone corridors with no crushing harm.
3. The youngest prince politely explains his quest to the dwarf and receives the iron wand, two small loaves, and instructions for the enchanted castle.
4. At the enchanted castle, the prince taps the iron door open and feeds bread to two round, calm lions before entering the hall with sleepy enchanted princes, rings, sword, and loaf.
5. The rescued princess welcomes the prince in the castle chamber, promises her kingdom and wedding after a year, and points him toward the spring of the water of life.
6. The prince oversleeps on the tempting bed, wakes at quarter to twelve, fills the cup at the fountain, and slips through the iron door as it snaps shut and clips only his shoe heel.
7. On the road home, the dwarf praises the sword and endless bread, reveals the trapped brothers, releases them after the youngest pleads, and warns him about their hearts.
8. The youngest prince helps three troubled kingdoms with the endless bread and magic sword, shown as food relief, lowered banners, and restored peaceful towns rather than battle.
9. On the ship home, the older brothers steal the water of life while the youngest sleeps, swap in sea water, then falsely cure the king and threaten the youngest into silence.
10. In the forest, the sorrowful huntsman admits the king's secret command; the prince and huntsman exchange clothes so the prince can escape unharmed.
11. Three wagons of gifts arrive from grateful kingdoms, the huntsman reveals the prince still lives, and the old king sends out a joyful proclamation of forgiveness.
12. The princess builds a shining golden road to her palace; the two older brothers ride beside it to avoid touching it and are turned away at the gate.
13. The youngest prince, thinking only of the princess, rides straight along the golden road; the gate opens, the princess recognizes him, and their wedding is celebrated.
14. The prince returns to his father, tells the truth about the betrayal, the king reconciles with him, and the two older brothers sail away forever on a small distant ship.

## Scene Plan: `grimm/the_three_little_birds`

1. On Keuterberg, the small king rides out hunting with two ministers while three cowherd girls watch from the mountain; the later triple wedding is suggested with tiny ribbons and flowers.
2. The queen's first star-marked baby boy is born, the jealous sisters set a cradle adrift on a calm river, a little bird sings above it, and a fisherman safely rescues him.
3. The second baby boy follows the same magical river rescue, and the fisherman's warm home now has two boys growing together.
4. The baby girl is set afloat with the bird singing again; the king is misled, and the queen is shown in a gentle locked tower room rather than a harsh prison.
5. The eldest boy grows up, is called a foundling by other boys near the fishing bank, learns the truth from the old fisherman, and sets out to find his father.
6. At the great water, the first boy greets an old woman fishing, she carries him across, and his long search fades into a misty road.
7. The second boy leaves to find his brother, and the lonely sister politely greets the old woman and receives a wand with instructions for the black dog, castle, fountain, water, and caged bird.
8. The sister bravely passes the big black dog, crosses the open castle, and collects the caged bird and a glass of fountain water from the tree-filled well.
9. The sister finds her two brothers, taps the black dog with the wand in a bright nonviolent sparkle, and the dog becomes a friendly prince while the old woman ferries everyone home.
10. The restless second son plays a flute while hunting, the king hears him, questions him, and follows him back to the fisherman.
11. In the fisherman's cottage, the little bird on the wall sings the truth to the astonished king, revealing the queen and the three children.
12. Back at the castle, the queen drinks the fountain water and recovers, the family reunites, the false sisters' punishment is only a sealed royal judgment scroll, and the daughter stands peacefully with the prince.

## Scene Plan: `grimm/old_hildebrand`

1. A village parson whispers a sneaky plan to the peasant wife while she sits beside the cottage bed, shown as harmless comic plotting with folded blankets and no romance.
2. The wife pretends to be sick through the week, and kind old Hildebrand listens carefully before going to the Sunday sermon.
3. In the small village church, the parson preaches the fake cure: a pilgrimage to the far Gockerli hill with a sack and a coin for laurel leaves.
4. Hildebrand rushes home, joyfully takes the sack and coin, and starts the road toward the distant hill while the wife suddenly looks lively again.
5. On the road, the egg merchant friend warns Hildebrand about the trick and hides him inside a giant egg basket to carry him back home.
6. At the cottage that evening, pancakes, fiddle, and a suspiciously merry party fill the room while the egg basket rests by the warm stove.
7. The song game reveals Hildebrand in the basket, he pops out in comic surprise, and the parson flees through the open door in a harmless slapstick chase.


## Scene Plan: `grimm/the_peasants_wise_daughter`

1. The poor peasant and his wise daughter receive a small field from the king, dig it together, and discover a golden mortar in the soil.
2. The father gives the mortar to the king, is asked for the missing pestle, and sits in a gentle prison scene wishing he had listened to his daughter.
3. The daughter answers the king's riddle by arriving modestly wrapped in a fishing net, gently dragged by a donkey along the road ruts; the father is freed and the wedding follows.
4. Years later, wood sellers stop by the palace, a foal lies between two oxen, and the peasants argue while the king gives the mistaken verdict.
5. The queen advises the wronged peasant, who fishes with a net on dry ground and answers the king with the ox-and-foal comparison.
6. After the peasant reveals the queen's advice, the king dismisses her but allows her to take the dearest thing; she prepares a magical farewell sleep drink.
7. The queen wraps the sleeping king safely in white linen, carries him by carriage to her little cottage, and lays him in her own small bed.
8. The king wakes in the cottage, the queen explains that he is dearest to her, and they reconcile and return peacefully to the palace.


## Scene Plan: `grimm/the_raven`

1. The queen opens the palace window after losing patience, and the little princess changes into a raven in a soft swirl of feathers and moonlit magic.
2. In the dark but friendly forest, a traveler hears the raven princess and receives the warning about the old woman's food and the three afternoon carriages.
3. At the forest house, the old woman offers a harmless sleep-magic drink; the traveler waits on the tan heap but falls asleep as the white-horse carriage arrives.
4. The second and third afternoons repeat the failed wait with chestnut and black horses, ending with the raven princess leaving endless bread, meat, wine, a ring, and a letter.
5. The traveler wakes, reads the letter, and wanders through the dark forest for many days until he sees a candlelit tiny house beneath a huge friendly giant.
6. The traveler shares the endless food with the giant, and two giant brothers search oversized maps until they find the golden castle of Stromberg.
7. The giant carries the traveler near the golden castle; the traveler reaches the glass mountain, sees the raven princess circling in her carriage, slips, and builds a hut below.
8. After a year of waiting, the traveler finds three comic robbers arguing over a door-opening stick, an invisibility mantle, and a horse that can climb the glass mountain.
9. The traveler tests the mantle, horse, and stick, gives the robbers a harmless slapstick comeuppance, and rides up the glass mountain.
10. At the golden castle, the invisible traveler opens the door with the stick, reaches the princess's hall, and drops her ring into the golden wine cup.
11. The princess recognizes the ring, everyone searches, and finally they see the traveler outside on the magic horse with the mantle removed.
12. The traveler embraces the freed princess at the castle gate, and the golden castle prepares for a joyful wedding.


## Scene Plan: `grimm/the_king_of_the_golden_mountain`

1. The merchant learns his ships are lost at sea and meets a tiny charcoal-cloaked dwarf in the field where the dangerous bargain is made.
2. The little son happily hugs his father at home, the hidden gold appears in the attic, and the father grows worried as twelve years pass.
3. Father and son face the dwarf inside a protective circle, then the son is set adrift in a small boat as the father mourns from shore.
4. The boat carries the boy safely to an enchanted castle where he finds a white snake princess waiting in the empty final room.
5. The silent night trials are shown as chained shadow sprites and sparkling protection; the water of life restores him and the princess becomes human.
6. The rescued princess and boy marry at the Golden Mountain, then years later the king, queen, and little son part with the wishing ring promise.
7. The king returns home in borrowed shepherd clothes, reveals his raspberry birthmark, and rashly summons the queen and child despite his promise.
8. At the old river field, the queen removes the ring while he sleeps, leaves a slipper as a token, and returns with the child to her kingdom.
9. The deserted king wanders to three toy-like giants arguing over their inheritance: an invisible cloak, magic sword, and travel boots.
10. The king tests the cloak, sword, and boots with playful magic, then uses them to return to the Golden Mountain.
11. At the wedding feast, the invisible king quietly steals the queen's food and drink from her plate and cup while guests stare in confusion.
12. The queen retreats in fear and sorrow; the king reveals himself sternly but without physical violence, and the wedding spell begins to break.
13. The true king enters the hall with the magic sword; the challengers' crowns and helmets tumble away in a bright symbolic justice flash.
14. The Golden Mountain is restored under warm sunlight, with the king standing peacefully beside the closed magic cloak, sword, boots, and ring.


## Scene Plan: `grimm/the_gnome`

1. The three princesses walk in the palace garden beneath the beloved apple tree, whose fruit glows as harmless magical red apples.
2. The youngest princess shares the enchanted apple with her sisters, and all three sink gently underground in a sparkling earth-magic swirl.
3. The worried king announces the search, and three huntsmen discover the empty castle with a warm magical feast.
4. The tiny earth mannikin tests the older huntsmen with the dropped bread trick, while Hans later refuses the trick and earns the secret of the well.
5. Hans is lowered in the basket with bell and sword after the older brothers lose courage at the well.
6. In the underground rooms, Hans rescues the three princesses from toy-like many-headed dragons, using bright magic flashes instead of gore.
7. Hans sends the princesses up in the basket, tests the brothers with a stone, and the false brothers cut the rope and run off with the princesses.
8. Hans plays the magic flute; many tiny earth folk lift him back to daylight by his hair in a comic, painless flight.
9. Hans reaches the palace, the princesses reveal the truth, the false brothers' punishment stays offscreen as a closed royal judgment scroll, and the youngest princess is safely reunited with Hans; the English-only glass-shoes coda is represented by tiny broken glass slippers as a whimsical narrator prop.

## Scene Plan: `grimm/the_young_giant`

1. Tiny Thumbling begs to join his father ploughing; the father sets him safely in a furrow as a gentle giant appears over the hill.
2. The old giant raises Thumbling kindly in a forest cottage and tests his growing strength with young and old trees.
3. The young giant returns to the field, shows his frightened father his grown strength, and presses the plough too deeply into the soil.
4. At home, the mother is astonished, the young giant eats enormous meals, breaks the iron staffs, and decides to go into the world.
5. In the smithy, the greedy smith hires the young giant for comic "blow" wages, and the first hammer strike sinks the anvil.
6. The smith tries to dismiss him, and the young giant sends him flying harmlessly over soft hay before taking an iron bar as a walking stick.
7. As a farm head-servant, the young giant sleeps late, eats pea broth, blocks the ravine, and still brings home a huge tree and cart before the others.
8. At the year's end, the worried bailiff and clerks plan the well trick while the young giant calmly agrees to clean the well.
9. The millstone falls into the well, but the young giant emerges unharmed wearing it like a comic necktie.
10. In the haunted mill, invisible hands serve a feast, candles go dark, and the young giant answers spooky ear-boxes with slapstick courage.
11. After the haunted mill is freed, the panicked bailiff and wife are blown out of windows in soft comic arcs and hover harmlessly in the sky.
12. The young giant takes his iron bar and walks onward down a bright road, leaving the village behind with a playful, open-ended finish.

## Scene Plan: `grimm/the_goose_girl`

1. The old queen prepares the princess for the distant wedding journey, gives her treasures, Falada, and a protective token.
2. At the first brook, the waiting-woman refuses service, and the princess drinks humbly while the token warns of her sorrow.
3. At the second stream, the token drifts away, the waiting-woman swaps horses and clothing, and Falada quietly remembers the truth.
4. At the castle, the false bride is welcomed, the old king notices the real princess, and she is sent to tend geese with Conrad.
5. Falada is silenced by the false bride, but the princess preserves Falada's memory at the city gate as a gentle magic sign.
6. On the first goose-field morning, Falada answers at the gate and the wind blows Conrad's hat away while the princess combs her shining hair.
7. The second goose-field day repeats the gate and wind magic, and Conrad complains to the old king.
8. The old king secretly observes the gate, the geese, the wind, and the princess's shining hair.
9. The princess finally tells her sorrow: English uses the iron-oven confession, while Chinese uses a direct tearful confession after the king's questioning.
10. The old king restores the true princess in royal clothing and reveals the false bride to the prince.
11. At the feast, the old king exposes the deception through a riddle, with justice kept offscreen and symbolic.
12. The true couple marries and rules peacefully, with the geese, Falada's memory, and the journey resolved.

## ImageGen Recovery Brief: `grimm/the_goose_girl`

Status: generation resumed in the 2026/07/03 04:07 run after the built-in `image_gen` tool became available. Do not connect metadata or create placeholder assets until 12 accepted non-watercolor images exist. Earlier blocked checks at 2026/07/03 03:45, 2026/07/03 03:47, and 2026/07/03 03:49 remain historical context only.

Global prompt prefix for every scene:

```text
Use case: illustration-story
Asset type: picture-book scene for wind-fairy-tales
Style/medium: match the accepted project references grimm/the_golden_key and grimm/the_wolf_and_the_seven_little_goats: 2-3 head chibi cartoon characters, big heads, exaggerated readable expressions, thick black cel-shaded line art, bright warm flat colors, simple nostalgic Japanese storybook/cartoon backgrounds, clean WebP-ready composition.
Composition/framing: landscape storybook frame, 4:3-ish, clear focal action, generous breathing room, no text.
Constraints: absolutely no watercolor, no generic painted picture-book rendering, no realistic gore, no blood, no severed or graphic body detail, no horror, no watermark, no visible typography.
```

Scene prompts to generate as `public/picture-books/grimm/the_goose_girl/scene-01.webp` through `scene-12.webp`:

1. Old queen in a warm castle chamber prepares her chibi princess daughter for a distant wedding journey, with small treasure chests, folded royal clothing, the speaking white horse Falada waiting outside the window, and a gentle protective token shown as a glowing ribbon/locket rather than blood.
2. First brook scene: the proud waiting-woman stays on horseback and refuses to help, while the princess kneels safely at a clear brook with a golden cup nearby and a tiny glowing token warning her with soft magic light.
3. Second stream scene: the protective token drifts away on sparkling water, the waiting-woman takes Falada and royal clothing, the princess stands in plain travel clothes beside the other horse, and Falada watches sadly but safely.
4. Castle arrival: the prince welcomes the false bride on Falada, the true princess waits quietly in the courtyard below, and the old king notices her from an upper window.
5. Falada memory gate: show the false bride's command symbolically and gently; the princess places or looks up at a glowing Falada memory sign at the dark city gate, with no severed head, no gore, and no scary detail.
6. First goose-field morning: the princess and Conrad drive geese through the gate, Falada's memory sign glows, the wind playfully blows Conrad's hat away while the princess combs shining hair in the sunny meadow.
7. Second goose-field day: repeat the gate and meadow magic with fresh composition, Conrad chases his hat over rolling hills, geese flap cheerfully, and the princess finishes pinning her shining hair.
8. The old king investigates: Conrad reports in the palace, then the old king secretly watches from behind a bush as the goose girl, geese, wind, hat, and shining hair reveal the magic.
9. Confession scene: combine the English iron-oven beat and Chinese direct confession safely; the princess tearfully speaks her sorrow beside a warm, unlit iron oven while the old king listens kindly, with no threat or horror.
10. Restoration scene: the old king gives the true princess royal clothing, the prince learns the truth, and the restored princess stands modestly glowing in the palace.
11. Feast and symbolic justice: banquet table with prince, true princess, false bride, and old king; the king tells the riddle with a small closed toy barrel and two white horses as symbolic props, with the consequence kept offscreen.
12. Peaceful ending: the true couple marries and rules kindly, geese gather near the palace garden, Falada's memory appears as a soft glowing horse silhouette, and the journey resolves warmly.

Draft text ranges for the eventual `lib/pictureBooks.ts` entry, calibrated to the current app paragraph/sentence splitter:

```ts
// Scene 1
en: [{ paragraphIndex: 0 }]
zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]

// Scene 2
en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 8 }]
zh: [{ paragraphIndex: 2, paragraphEnd: 7 }]

// Scene 3
en: [{ paragraphIndex: 1, sentenceStart: 8 }]
zh: [{ paragraphIndex: 7, paragraphEnd: 12 }]

// Scene 4
en: [{ paragraphIndex: 2, paragraphEnd: 4 }]
zh: [{ paragraphIndex: 12, paragraphEnd: 14 }]

// Scene 5
en: [{ paragraphIndex: 4 }]
zh: [{ paragraphIndex: 14 }]

// Scene 6
en: [{ paragraphIndex: 5, paragraphEnd: 18 }]
zh: [{ paragraphIndex: 15, paragraphEnd: 34 }]

// Scene 7
en: [{ paragraphIndex: 18, paragraphEnd: 31 }]
zh: [{ paragraphIndex: 34, paragraphEnd: 53 }]

// Scene 8
en: [{ paragraphIndex: 31, paragraphEnd: 44 }, { paragraphIndex: 44, sentenceStart: 0, sentenceEnd: 1 }]
zh: [{ paragraphIndex: 53, paragraphEnd: 74 }]

// Scene 9
en: [{ paragraphIndex: 44, sentenceStart: 1, sentenceEnd: 8 }]
zh: [{ paragraphIndex: 74 }, { paragraphIndex: 75, sentenceStart: 0, sentenceEnd: 2 }]

// Scene 10
en: [{ paragraphIndex: 44, sentenceStart: 8, sentenceEnd: 11 }]
zh: [{ paragraphIndex: 75, sentenceStart: 2, sentenceEnd: 5 }]

// Scene 11
en: [{ paragraphIndex: 44, sentenceStart: 11, sentenceEnd: 15 }]
zh: [{ paragraphIndex: 75, sentenceStart: 5 }, { paragraphIndex: 76 }]

// Scene 12
en: [{ paragraphIndex: 44, sentenceStart: 15 }]
zh: [{ paragraphIndex: 77 }]
```

## Scene Plan: `grimm/the_singing_springing_lark`

1. The father asks his three daughters what gifts they want; the elder two ask for jewels, while the youngest asks for her special gift (lark in EN, rose in ZH).
2. On the return journey, he finds the enchanted castle garden/tree, the desired gift, and the lion who demands the first greeting at home.
3. The youngest daughter receives the costly gift, comforts her father, and bravely goes to the lion's forest castle.
4. The lion is revealed as an enchanted prince at night; their marriage and first sister's wedding visit are peaceful.
5. At the second sister's wedding, a stray candle ray enters the protected chamber and the prince turns into a white dove.
6. The heroine follows the white dove's feathers and safe red magic drops for nearly seven years until the trail disappears.
7. The heroine asks the sun, moon, and winds for help, receiving a casket, an egg, and wind advice about the Red Sea.
8. At the Red Sea, the heroine uses a willow reed to help the lion against the dragon; both become human, but the enchanted princess carries the prince away.
9. The heroine reaches the new castle and trades the sun-bright dress for one night near the sleeping prince.
10. The moon egg becomes a golden hen and chicks, giving her a second chance to reach the prince.
11. The prince learns the truth, avoids the sleeping draught, recognizes his faithful wife, and breaks the forgetfulness spell.
12. The couple escapes by night and returns home to reunite with their grown child.

## Scene Plan: `grimm/clever_grethel`

1. Grethel proudly admires her red rosette shoes in the cozy kitchen and introduces her habit of tasting food.
2. The master asks Grethel to prepare two roast chickens for an evening guest, then leaves to fetch him.
3. While waiting, Grethel gets thirsty, tastes the first chicken, and eats the wings as a comic temptation beat.
4. Grethel eats both chickens, leaving two empty plates just as the master returns and prepares the table.
5. The guest arrives; Grethel whispers a false warning that turns harmless carving preparation into an ear-cutting misunderstanding.
6. Grethel tells the master the guest stole the chickens; the master asks for just one back while the frightened guest runs away protecting his ears.

## Scene Plan: `grimm/the_old_man_and_his_grandson`

1. The elderly grandfather struggles at the family table and spills soup unintentionally.
2. He eats sadly behind the stove after a bowl breaks, and a simple wooden bowl replaces it.
3. The little grandson gathers wood and explains that he is making a future bowl for his parents.
4. The parents repent and welcome the grandfather back to the family table with dignity.

## Scene Plan: `grimm/the_water-nix`

1. A brother and sister play beside a well and fall into a harmless magical blue glow.
2. The water-nix gives impossible chores: tangled flax, a leaky bucket, a blunt axe, and hard dumplings.
3. The children escape while the nix is away, and she returns to chase them.
4. The brush and comb become huge bristle and comb-tooth mountains that slow the nix without injury.
5. The mirror becomes a smooth glass mountain; the children escape safely and the nix returns to the well.

## Scene Plan: `grimm/the_death_of_the_little_hen`

1. Hen and cock visit nut-hill and agree to share, while hen secretly finds a huge nut.
2. Hen chokes symbolically and cock rushes off to fetch water.
3. The errand chain passes through spring or well, bride, willow wreath, red silk, and water.
4. Cock returns too late; animals gather sadly and mice build a small flowered funeral cart.
5. The funeral procession grows with fox, wolf, bear, deer, and other forest animals.
6. At the stream, straw and coal fail as harmless symbols, and a stone helps cock cross safely.
7. A soft twilight flower mound closes the story with quiet grief and no bodies or drowning shown.

## Scene Plan: `grimm/brother_lustig`

1. Brother Lustig leaves the war with a small ration bundle and a few coins.
2. He generously shares with three beggars, then meets a soldier companion.
3. St. Peter heals a sick peasant with gentle golden light, and they receive a lamb.
4. Campfire lamb meal; Brother Lustig hides the eaten heart as a comic moral test.
5. The river rises around him while he refuses to confess, staged as harmless blue magic.
6. First palace miracle restores the princess with offscreen golden light, and the heart truth is confessed.
7. Alone, Brother Lustig squanders his reward and botches a second palace miracle, all body-horror kept offscreen.
8. St. Peter rescues him and gives him the magic knapsack.
9. Roast geese appear by magic, and two hungry travelers are blamed in a comic misunderstanding.
10. In a haunted castle, tiny comic devils are captured in the knapsack without horror.
11. Hell refuses Brother Lustig, and he tricks his way into heaven inside the knapsack as a comic afterlife ending.

## Scene Plan: `grimm/gambling_hansel`

1. Hansel loses his home and belongings through gambling, staged as a cautionary comic setup.
2. The Lord and St. Peter ask for shelter at Hansel's humble home.
3. Hansel loses the bread money, then brings bread and miracle wine.
4. He asks for winning cards, winning dice, and a magic fruit tree.
5. Hansel wins half the world, and Death is sent for him.
6. Death climbs the magic tree and is trapped there for seven years.
7. Death is freed and takes Hansel; Heaven and Purgatory reject him.
8. Hansel gambles in Hell, cracks Heaven with devils, then is thrown down as a symbolic cautionary ending.

## Scene Plan: `grimm/hans_in_luck`

1. Hans receives a head-sized gold lump after seven years of work.
2. He swaps the heavy gold for a horse.
3. The horse runs too fast, and Hans falls harmlessly into a ditch.
4. Hans swaps the horse for a cow.
5. On the hot road, the cow gives no milk and kicks him; a butcher helps, with slaughter talk kept offscreen.
6. Hans swaps the cow for a pig.
7. A boy scares Hans with stolen-pig talk, and Hans swaps the pig for a goose.
8. Hans happily imagines roast goose, fat, feathers, and his mother's joy.
9. A grinder sings while Hans swaps the goose for a stone and grindstone.
10. The heavy stones fall into the water, and Hans feels free as he runs home.

## Scene Plan: `grimm/hans_married`

1. Hans sits safely behind the warm stove with milk, white bread, and a bright coin while his uncle sets up the plan.
2. The uncle visits the rich peasant's family in patched trousers, using the patches-as-fields wordplay as a comic misunderstanding.
3. After the wedding, Hans changes into his patched smock and points to his clothing patches while the bride looks between the garment and the fields.
4. The closing wedding-guest riddle becomes a playful dream vignette: snow hat melting, cobweb coat snagging, and glass shoes cracking as symbolic props.

## Scene Plan: `grimm/the_fox_and_the_geese`

1. The fox meets a flock of geese in a meadow and announces his hunger, staged as comic suspense rather than danger.
2. The geese ask to pray and begin a long, rhythmic gaggle prayer while the fox waits impatiently.
3. The endless goose prayer continues with the geese alive and lively, leaving the fox stuck waiting in a humorous open ending.

## Scene Plan: `grimm/the_poor_man_and_the_rich_man`

1. A humble glowing traveler reaches a twilight road between the rich mansion and the poor cottage.
2. The rich man refuses the plainly dressed traveler from a closed window and gate.
3. The poor couple welcomes the traveler, shares potatoes and goat milk, and offers him their bed while they sleep on straw.
4. At sunrise, the traveler grants three modest wishes and the poor couple's cottage becomes a clean red-roofed house.
5. The rich couple notices the new house, learns what happened, and the rich man rides after the traveler to ask for wishes.
6. The rich man's first careless wish makes the horse collapse in the source, shown instead as a harmless magical sleep on a cloud cushion.
7. Under the hot sun, the second careless wish sends the saddle home and leaves the rich man's wife safely stuck on it as slapstick.
8. The third wish frees the wife from the saddle, while the poor couple remains peaceful and content in their new home.

## Scene Plan: `grimm/the_pink`

1. The queen prays by the palace window, a messenger promises a son, and the baby prince arrives under gentle pink blossoms.
2. The cook's false accusation is symbolized by a red ribbon and rose while the queen remains safe in a tower with doves.
3. The prince wishes a bright palace garden and kind companion girl into being.
4. The companion girl protects the prince, red leaves replace any graphic proof, and the cook is turned into a black poodle by magic.
5. The prince travels with the pink flower, opens the tower, and joyfully reunites with his mother.
6. The prince returns in huntsman disguise; the magical golden deer remain living silhouettes and the feast is vegetarian.
7. At the feast, the truth is revealed through the poodle/cook shadow and the pink flower becomes the girl again.
8. The queen returns in peace with doves, and the prince and girl celebrate a respectful wedding without showing punishment or memorial imagery.

## Scene Plan: `grimm/the_fox_and_the_cat`

1. The polite cat greets the arrogant fox, who looks down on her.
2. The cat explains her one useful skill while the fox boasts of a hundred arts and a sack of cunning.
3. Hounds arrive; the cat climbs safely, and the fox is only shown cornered/tangled, with biting and death kept out of the artwork.

## Scene Plan: `grimm/gossip_wolf_and_the_fox`

1. Mother Wolf invites the fox to be godfather at a cozy woodland feast and trusts his cleverness.
2. The fox points her toward the sheepfold but rests at the forest edge instead of helping.
3. The dog and farmers surprise Mother Wolf, with the caustic washing mixture rendered as harmless soap bubbles.
4. The fox pretends to be hurt, is carried home, then hops away laughing with no real injury shown.

## Scene Plan: `grimm/the_wolf_and_the_fox`

1. The fox brings the wolf toward the sheep pen, but the greedy wolf returns for more and is chased away with harmless broom slapstick.
2. The fox steals pancakes, the wolf breaks the dish by returning for more, and the farmyard chase repeats the greed lesson.
3. In the cellar, the wolf eats from the barrel while the fox keeps testing the escape hole.
4. The fox escapes through the hole while the overfull wolf gets stuck; the source ending is kept offscreen as comic comeuppance.

## Scene Plan: `grimm/the_wolf_and_the_man`

1. The fox warns the boastful wolf about humans, and the wolf insists on seeing one.
2. Fox and wolf watch an old soldier, a schoolboy, and finally a hunter pass along the road.
3. The wolf rushes at the hunter, but the conflict is drawn as dust, shield, stars, and clean bandages with no gore.
4. The bandaged wolf returns with an exaggerated story, and the fox gently scolds his boasting.

## Scene Plan: `grimm/six_soldiers_of_fortune`

1. The discharged soldier receives only three coins and meets the friendly strongman carrying uprooted trees as toy-like firewood.
2. The team grows to six with far-seeing, wind-blowing, swift-running, frost-hat, strength, and leadership powers.
3. The runner wins the water-fetching race while dangerous stakes, skull, and rifle details are kept out of the artwork.
4. The iron-room trap becomes a safe icy banquet when the frost-hat companion cools the room.
5. The strongman carries the giant gold sack and the wind-blower turns the cavalry chase into parachute slapstick.
6. The six companions share the treasure peacefully and live contentedly.

## Scene Plan: `grimm/the_three_children_of_fortune`

1. The old father gives his three sons a rooster, a scythe, and a cat as simple gifts to use wisely.
2. The eldest son finds an island that does not know roosters and trades the time-calling bird for a donkey-load of gold.
3. The second son finds an island that does not know scythes and turns safe harvest work into fortune.
4. The youngest son brings the cat to a mouse-troubled palace, where the mice are staged as safely chased away rather than harmed.
5. The cat's meow is misunderstood, palace panic becomes symbolic paper-flame slapstick, and the cat escapes safely.

## Scene Plan: `grimm/jorinda_and_joringel`

1. The old forest castle and witch boundary are introduced while Jorinda and Joringel walk together at sunset.
2. The lovers become lost near the castle; Jorinda sings, turns into a nightingale, and Joringel freezes in place.
3. The witch carries the nightingale away in a cage, releases Joringel, and refuses to return Jorinda.
4. After shepherd exile, Joringel dreams of the magic purple-red flower and finally finds it on the ninth morning.
5. The flower opens the castle, protects Joringel, and helps him find the nightingale among the airy golden cages.
6. The flower breaks the spell, Jorinda is restored, the other birds are freed, and the story closes with a happy return home.

## Scene Plan: `grimm/the_twelve_huntsmen`

1. The prince gives his beloved a remembrance ring before riding away to visit his dying father and making a troubled promise.
2. The first bride grieves over the new betrothal and asks her father for eleven maidens exactly like herself.
3. The twelve maidens dress alike as huntsmen, ride to the king's court, and enter his service without being recognized.
4. The wise lion suggests the pea test, but a friendly servant warns the huntsmen and they pass it with steady steps.
5. The lion suggests the spinning-wheel test, the servant warns the huntsmen again, and they calmly ignore the wheels.
6. During the hunt, the ring reveals the true bride; the other princess is sent home respectfully, and the lion is trusted again.

## Scene Plan: `grimm/the_rabbits_bride`

1. The girl and her mother protect the cabbage garden while the rabbit twice invites the girl away and she refuses.
2. On the third visit, the rabbit carries the girl to the hutch and asks her to cook for the arriving guests.
3. Rabbit guests gather under the rainbow, but the girl is lonely and does not want to stay.
4. The girl leaves a straw figure by the pot and safely returns home; the rabbit discovers the trick and leaves sadly.

## Scene Plan: `grimm/all-kinds-of-fur_allerleirauh`

1. The queen's final promise and the king's grief begin the tale in a solemn royal bedroom.
2. The king's wrong demand is shown as a cracked-crown shadow while councillors warn him and the princess stands safely apart.
3. The princess requests the sun, moon, and star dresses plus a patchwork all-fur mantle, hoping the impossible tasks will stop the plan.
4. She escapes at night with the dresses, keepsakes, soot disguise, and patchwork mantle.
5. A different young king's hunting party respectfully discovers the disguised All-Kinds-of-Fur in a hollow tree and brings her to the palace kitchen.
6. From the kitchen and room under the stairs, she briefly appears at the first festival in the sun-bright dress.
7. The first soup clue reveals the golden ring, but All-Kinds-of-Fur keeps her identity hidden.
8. At the second festival the moon-bright dress appears, and the golden spinning wheel becomes the next soup clue.
9. At the third festival the star dress and ring clue lead back toward the kitchen.
10. The white finger, ring, golden reel, star dress, and golden hair reveal her identity, and the ending is staged as a respectful celebration.

## Scene Plan: `grimm/the_golden_goose`

1. The two older brothers refuse the tiny grey helper and end with harmless comic bandages.
2. The kind youngest son shares his simple food, and the helper points him toward the glowing old tree.
3. The youngest son finds the golden goose, and the innkeeper's three daughters become stuck in a safe magical chain.
4. The stuck-together parade grows across the field with the parson, assistant, and farmers as slapstick figures.
5. The serious princess laughs when the golden-goose parade reaches the castle.
6. The grateful forest helper sends friendly helpers who drink the wine cellar and eat the bread mountain.
7. The magical ship sails on land and water, the king yields, and the story closes with a joyful wedding/kingdom ending.

## Scene Plan: `grimm/the_three_feathers`

1. The old king blows three feathers; the youngest prince's feather falls beside a hidden trapdoor.
2. The youngest prince meets the friendly toad queen and receives the finest carpet while the older brothers bring coarse cloth.
3. The second test repeats the feather path, and the toad queen gives the youngest prince a sparkling ring.
4. For the third test, the turnip coach, mice, and little toad transform into a carriage, horses, and maiden.
5. The older brothers demand the hoop-leaping test; danger is drawn only as cushion-based slapstick.
6. The maiden leaps lightly, the objections end, and the youngest prince receives the crown.

## Scene Plan: `grimm/the_queen_bee`

1. Witling finds his reckless older brothers and follows them despite their teasing.
2. Witling protects the ant hill from being disturbed.
3. Witling protects the ducks and bees, keeping fire, smoke, and harm out of the artwork.
4. The brothers reach the enchanted castle; the grey-haired man reveals the tasks, and the saved ants gather the pearls.
5. The saved ducks bring up the princess's key from the lake.
6. The queen bee identifies the youngest princess, the spell breaks, and the castle wakes happily.

## Scene Plan: `grimm/the_little_peasant`

1. The poor little peasant and his wife ask the carpenter to build a brown wooden calf.
2. The cowherd carries the wooden calf to pasture, loses it, and the mayor awards the couple a real calf.
3. The little peasant carries the cowhide bundle and rescues a raven on the rainy road to the mill.
4. At the mill, the raven's croaks are framed as prophecies that reveal hidden food in the kitchen.
5. The fifth secret becomes a harmless cupboard surprise, and the little peasant leaves with coins.
6. The rich villagers copy the cowhide sale but receive only tiny coins at market.
7. The barrel danger is softened into a road-side trick where the shepherd swaps places and the little peasant leaves with sheep.
8. The little peasant returns with sheep while villagers mistake cloud reflections for lambs; the ending remains symbolic and non-graphic.

## Scene Plan: `grimm/the_two_brothers`

1. The poor broom-maker discovers the golden bird, feather, and egg while the identical twin boys watch nearby.
2. The golden coins reveal the magical heart-and-liver episode; the boys are sent away but a kind huntsman adopts them.
3. The foster huntsman completes their training, gives them dogs, gold, and the fate-showing knife.
4. The twins spare the hare, fox, wolf, bear, and lion, receiving two young companions from each animal.
5. The brothers divide the animals, promise loyalty, place the knife in a tree, and take separate roads.
6. The younger brother reaches the black-draped city and learns that the princess is to face the dragon.
7. On dragon mountain, he finds the chapel, glowing goblets, and the hidden magic sword.
8. The hunter, animals, and princess face the seven-headed dragon; danger is rendered as starry symbolic battle magic.
9. After the battle everyone sleeps, and the false marshal steals the glory while harm remains offscreen.
10. The faithful animals find the life-root, revive the hunter, and he returns when the city turns festive red.
11. The hare slips under the princess's chair and asks for royal bread, proving the animals know the true hero.
12. The fox and wolf bring roast meat and vegetables from the princess's chamber.
13. The bear and lion complete the royal meal with sweets and wine in a comic palace commotion.
14. The hunter feasts at the inn with his animals, then receives royal clothes and a six-horse carriage.
15. In the royal hall, the handkerchief, dragon tokens, and animal collars reveal the truth; justice stays offscreen.
16. The young king follows the white hart into the enchanted forest and is turned to stone by the witch.
17. The other brother sees the half-rusted knife, reaches the castle, and keeps a sword between himself and the queen as a loyalty symbol.
18. The other brother defeats the witch's trick, restores the stone figures, and reunites with his twin.
19. A jealous moment is shown symbolically through red leaves and a cracked-heart motif; the hare's life-root restores harmony.
20. Both brothers return through opposite gates, and the queen identifies her husband by the golden clasp on the lion.

## Scene Plan: `grimm/the_golden_bird`

1. The youngest son watches the golden apple tree, sees the golden bird, and brings one glowing feather to the king.
2. The two older brothers ignore the fox's advice and choose the bright merry inn instead of the humble one.
3. The youngest son spares the fox, rides on its tail, and follows the advice to rest at the plain inn.
4. In the castle treasure room, the golden bird in a wooden cage tempts him toward the golden cage and the guards wake.
5. The fox guides him toward the golden horse, but the golden saddle tempts him into a second capture.
6. The fox warns him about the princess, yet he lets her say farewell and the palace wakes.
7. The fox magically removes the mountain overnight so the princess can leave with the young man.
8. The fox's plan recovers the golden horse and golden bird, sending the young man, princess, and fox safely away together.
9. The fox gives the gallows-and-brook warning, and the young man compassionately pays to free his older brothers; danger is represented only by a distant symbolic warning post.
10. At the brook, the older brothers betray him and steal the treasures, but the dry moss and the fox keep the youngest son safe.
11. The youngest son returns disguised; the horse eats, the bird sings, the princess recognizes him, and justice remains offscreen.
12. The fox's final transformation is shown as golden forest magic, revealing the princess's long-lost brother with no cutting or injury shown.

## Scene Plan: `grimm/the_dog_and_the_sparrow`

1. A neglected hungry dog runs away and meets a helpful sparrow; the dog looks tired but not graphically distressed.
2. The sparrow helps the dog get meat and bread until he is full, framed as cautionary mischief rather than glamorous theft.
3. The dog naps on the road; the carter ignores warning and the death beat is shown only through stopped-time wagon shadow and a blanket/halo symbol.
4. The sparrow begins revenge with leaking wine and the first horse incident, rendered as slapstick symbols and startled silhouettes.
5. The second cask and remaining horses are lost; consequences escalate through icons and offscreen horse silhouettes.
6. The carter returns home, birds eat the corn, and the sparrow's warning becomes a busy cautionary attic scene.
7. The carter and wife wreck the house chasing the sparrow, shown as comic clutter and broken props rather than frightening realism.
8. The final punishment is symbolic: puff cloud, fallen hat, safe sparrow, and a quiet nest ending with no blood or wounds.

## Scene Plan: `grimm/roland`

1. The witch, her two daughters, the beautiful garment, and the whispered jealous plot are introduced symbolically.
2. The good stepdaughter survives the night danger by switching places and runs to Roland under moonlight; no gore is shown.
3. Roland advises stealing the magic wand, and tiny red answering drops delay the witch until she discovers the mistake.
4. The witch races after them in seven-league boots; the lovers become a lake and duck, then continue traveling.
5. The maiden becomes a flower and Roland a fiddler; the witch is trapped by enchanted dancing in a thorn hedge as slapstick.
6. Roland leaves to prepare the wedding, forgets the maiden, and she waits by a red milestone before becoming a lonely flower.
7. A shepherd finds the flower and brings it home, where warm invisible magic tidies the house.
8. The shepherd covers the flower with a white cloth, the spell breaks, and the maiden appears respectfully.
9. Roland's wedding approaches, and the faithful maiden is brought to sing in a bittersweet crowd scene.
10. Roland recognizes her voice, remembers the true bride, and the story ends with a joyful wedding.

## Scene Plan: `grimm/the_knapsack_the_hat_and_the_horn`

1. Three poor brothers leave home together to seek fortune.
2. Silver and gold tempt the two older brothers, while the youngest continues onward.
3. The youngest reaches the endless forest and finds a magical wishing-cloth.
4. He tests the wishing-cloth with a feast and chooses further adventure rather than stopping.
5. The first charcoal-burner receives a feast and proposes trading the magic knapsack.
6. The knapsack summons toy-like soldiers who retrieve the wishing-cloth without graphic harm.
7. The second charcoal-burner offers a hat with cannon magic, staged as symbolic pop-clouds.
8. The third charcoal-burner offers a horn, so the traveler now holds all three magic items.
9. The rich brothers reject him, and anger summons soldiers in a softened, non-bloody way.
10. The king's troops are routed by soldiers and the magic hat, shown as toy-like battlefield chaos.
11. The hero demands the princess and kingdom; the forced wedding is staged as tense court consequence, not romance.
12. The princess steals the knapsack and has him expelled, shown as court trickery rather than violence.
13. The hat saves him, but the princess deceives him again and steals it.
14. The horn destroys fortifications in distant symbolic crumbling; bodies and crushing are kept offscreen.

## Scene Plan: `grimm/king_thrusbeard`

1. The proud princess mocks suitors at a royal feast; reactions are exaggerated but not cruel.
2. She laughs at King Thrushbeard, and her father angrily vows a consequence, shown as cartoon steam rather than threat.
3. A poor fiddler arrives, marries the princess, and leaves the palace with her using patched clothes and a small bundle.
4. On the road, forest, meadow, and town are revealed as King Thrushbeard's lands, with regret shown gently.
5. The couple reaches a tiny hut where the princess learns cooking and chores in a cramped but cozy space.
6. Basket-weaving and spinning fail, with hand pain shown only through tiny bandages and mild wincing before pottery-selling begins.
7. The pottery sells well until a rider breaks everything in a cartoon crash of pots.
8. The princess becomes a palace kitchen maid and carries leftovers home while retaining dignity.
9. A neutral palace celebration combines the English wedding and Chinese birthday-ball beats.
10. The public spill and disguise reveal are softened into surprise, scattered soup jars, and no mob cruelty.
11. The princess repents, Thrushbeard comforts her, and the wedding/reconciliation ends warmly.

## Scene Plan: `grimm/fundevogel_bird-foundling`

1. The forester hears crying, finds the child safely high in a tree after a bird carried him there, and rescues him gently.
2. The child is named Fundevogel and grows up warmly beside Lina; the children love being together.
3. Old Sanna fetches many pails of water and whispers her dangerous plan; the threat stays symbolic through steam and worried faces.
4. Lina and Fundevogel promise never to leave each other, then flee together after the forester goes hunting.
5. The cook discovers the empty beds, panics comically, and sends servants to chase the children.
6. The first chase becomes rose-tree magic, with Fundevogel as a rose-tree and Lina as a rose, all transformation shown with sparkles.
7. The second chase becomes church-and-chandelier magic, frustrating the pursuers in a playful way.
8. The final fishpond-and-duck magic defeats the cook through a comic splash, and the children return home happily.

## Scene Plan: `grimm/sleeping_beauty`

1. A longed-for royal child is promised beside the water, then celebrated with a warm feast, with frog and fish ripple motifs joining both source versions.
2. Twelve wise women give blessings while the uninvited thirteenth figure softens the curse into a purple ribbon of sleep magic.
3. The princess grows joyfully and explores the castle until she discovers an old tower, a little door, and a golden key.
4. The spindle scene and sleep spell are shown as golden sparkles with no wound or blood, while the whole palace gently falls asleep.
5. The hundred-year legend is shown through a flower-thorn hedge with distant prince silhouettes and signposts, with no bodies or injury.
6. The destined prince arrives after hearing the old man's warning, and the thorn hedge opens into large friendly flowers.
7. The prince walks through the sleeping palace to the quiet tower, where the princess awakens in soft magical light rather than a close-up kiss.
8. The castle wakes in comic layers, from animals and kitchen helpers to the court, and the wedding celebration closes the story.

## Scene Plan: `grimm/the_six_swans`

1. The lost king meets the mysterious old woman in a forest maze, with no horror.
2. The bargain and new queen are shown through a cottage hearth and uneasy palace wedding.
3. The king hides seven children in a forest castle, guided by a magic yarn path.
4. Silk shirts turn the brothers into swans through sparkling white ribbons and feathers.
5. The sister finds the swan brothers at a moonlit hut and shares a warm reunion.
6. The brothers explain the six-year silent task with flower shirts, asters, and a moon-clock vow.
7. The silent sister sews calmly in a tree while hunters wait respectfully below.
8. A new palace life begins as the king offers help and the sister stays focused on sewing.
9. False accusations are shown as nursery shadows and scroll seals, with children safe in protected vignettes.
10. On the last day, a neutral courtyard platform replaces any execution imagery, and six swans arrive with glowing shirts.
11. Truth, sibling reunion, children returned safely, and restored peace; justice remains offscreen and symbolic.

## Scene Plan: `grimm/old_sultan`

1. Old Sultan overhears the farmer's plan outside the cozy farmhouse; no weapon is shown.
2. In the forest, the wolf suggests a staged rescue as comic scheming.
3. The pretend rescue wins Sultan a safe home, with the child shown as a smiling soft bundle and never distressed.
4. Sultan stays loyal when the wolf wants sheep; the sheepfold caper becomes straw-and-dust slapstick.
5. The forest challenge turns into a misunderstanding as the three-legged cat's raised tail is mistaken for a sword.
6. The hiding gag ends with the boar bolting, the embarrassed wolf in a tree, and peaceful reconciliation.

## Scene Plan: `grimm/the_almond_tree`

1. A wish beneath the almond tree moves through seasons until the child is born and the mother is gently memorialized.
2. The mother is remembered under the almond tree, the father remarries, and jealousy begins in the new household.
3. Red apples, a closed chest, and a white scarf become clue props while the dangerous moment stays offscreen.
4. Marjory stands in the kitchen with a covered soup bowl and worried faces; no human material or violence is shown.
5. Marjory grieves beneath the almond tree, and the scarf bundle transforms into a glowing magical bird.
6. The bird visits the goldsmith and receives a golden chain.
7. The bird visits the shoemaker; townsfolk gather, and red shoes are given.
8. The bird visits the mill; millers pause, and the millstone is staged as a symbolic justice prop.
9. The bird returns home, the father hears its song, and the golden chain falls safely to him.
10. Marjory receives the red shoes and feels light-hearted again.
11. The stepmother goes outside; justice is shown only through distant millstone shadow, smoke, and startled reaction.
12. Smoke clears, the brother returns, and father, Marjory, and brother share a peaceful meal.

## Scene Plan: `grimm/fitchers_bird`

1. A wizard disguised as a weak beggar arrives with a basket at the home of three sisters, then carries the eldest toward a magnificent forest house.
2. Keys, a fragile egg, and a forbidden door create the test; the dangerous chamber is represented only by a closed red-marked door, a key, and a stained egg clue.
3. The wizard sees the red-spotted egg, the first two sisters' danger stays offscreen, and the clever third sister receives the keys and protects her egg.
4. The third sister discovers and rescues her sisters through glowing restoration magic, then passes the egg test.
5. The third sister hides her rescued sisters under gold in the basket, and the wizard carries them home while the basket voice keeps him moving.
6. The clever bride prepares the feast, places a flowered skull-mask decoy at the garret window, and disguises herself with honey and feathers as Fitcher's bird.
7. The feathered bride walks past wedding guests and the bridegroom, answering their rhyme-like questions with safe repeated gestures instead of visible text.
8. The decoy fools the bridegroom, relatives arrive to rescue the heroine, and final justice is shown as distant locked doors and contained magical firelight without visible punishment.

## Scene Plan: `grimm/thumbling_as_journeyman`

1. Tiny Thumbling receives a toy-like needle sword, visits the kitchen, and rides warm steam outside.
2. Poor food and the mistress' chalk threat turn into a harmless thimble, cloth, table, and drawer chase.
3. Bumbling robbers invite Thumbling to help, and he slips safely through a treasure-room crack while sentries mistake him for a spider.
4. Thumbling plays coin hide-and-seek, outwits the guards, refuses to become robber captain, and keeps only one small coin.
5. At the inn, the grass-bundle prank and cow episode are shown as symbolic barnyard slapstick with a funny muffled voice.
6. The sausage-workshop danger stays offscreen while Thumbling darts through warm smoke ribbons and abstract sausage shapes to escape.
7. A mischievous fox catches Thumbling, then negotiates a bargain and carries him home without predatory danger.
8. Thumbling reunites with his father, gives him the small coin, and the final fowl bargain is represented gently through feathers/tokens and family love.

## Scene Plan: `grimm/frau_trude`

1. A curious girl talks about Frau Trude at home while her worried parents warn her not to go.
2. The girl walks toward Frau Trude's strange cottage anyway, with curiosity shown as bright sparkles and cautious body language.
3. Inside the strange house, Frau Trude asks why the girl is pale while charcoal, green, red, and fiery figures appear only as safe profession-coded silhouettes.
4. The witch reveal and fire danger are handled symbolically with magic sparkles, a wooden block/log, and a contained hearth glow, with no child shown in flames or pain.

## Scene Plan: `grimm/the_godfather`

1. A tired poor father with many children dreams by the hearth, then meets a mysterious stranger outside the gate.
2. The stranger gives the grown godson a glowing cup of magic water, and the healer learns to read symbolic bedside signs.
3. The man visits the godfather's strange house, where broom, shovel, root-like fingers, cabbage heads, and lively fish form a safe surreal staircase.
4. At the fifth door, the man peeps through a keyhole and sees the godfather's horn-shaped shadow before the godfather hides under the blanket.
5. The godfather explains everything away, the fish present themselves as a comic clue, and the alarmed man runs safely out of the house.

## Scene Plan: `grimm/herr_korbes`

1. Cock and hen set out in their bright red-wheeled carriage, and a friendly cat asks to ride along.
2. The cheerful travel party grows as cock gives a warning rhyme and the millstone, egg, duck, pin, and needle climb aboard.
3. Herr Korbes is away, so the travelers hide around the empty house and barn in clear comic positions.
4. Herr Korbes returns to a chain of harmless slapstick surprises, ending with a softened dust-cloud comeuppance instead of visible injury.

## Scene Plan: `grimm/the_robber_bridegroom`

1. The miller's cozy home receives the wealthy suitor, whose smile is too polished while the young woman feels uneasy.
2. The young woman walks the forest trail to his lonely house, following ashes and secretly dropping peas and lentils.
3. A lonely caged bird warns her inside the quiet house, turning the setting into a safe mystery scene.
4. A kind old woman hides the young woman behind a large cellar cask and promises to protect her.
5. The danger is shown only through symbolic clues: theatrical robber shadows, colored cups, and a glinting ring near the cask, with no victim or gore shown.
6. Under moonlight, the young woman and old woman escape while sleeping silhouettes remain far behind and sprouting peas mark the path.
7. At the wedding feast, the brave young woman tells the story as if it were a dream while guests listen closely.
8. The ring proves the truth, the robber bridegroom is safely escorted to lawful justice, and the heroine stands protected among family and guests.

## Scene Plan: `grimm/the_wedding_of_mrs_fox`

1. First tale: old nine-tailed Mr. Fox pretends to sleep under the bench while Mrs. Fox and Miss Cat wait upstairs.
2. A one-tailed fox suitor arrives, Miss Cat carries the message upstairs, and Mrs. Fox rejects him.
3. More fox suitors arrive in a funny staircase parade, each with more tails.
4. A nine-tailed suitor is accepted, and old Mr. Fox jumps up to chase everyone out in harmless comic outrage.
5. Second tale: Miss Cat receives the wolf suitor while Mrs. Fox asks about red stockings and a pointed mouth.
6. Dog, stag, hare, bear, lion, and other suitors appear in a quick rejected parade.
7. A young fox with red stockings and a pointed mouth is accepted, ending with a bright dancing wedding.

## Scene Plan: `grimm/tom_thumb`

1. Tom Thumb's parents wish for a tiny child by the hearth, and the beloved child arrives no bigger than a thumb.
2. Tom sits safely in the horse's ear and proudly guides the wagon toward the forest while his mother spins.
3. Two strangers notice the invisible driver, Tom rejoins his father in the forest, and he whispers that he can safely return after their trick.
4. Tom rides on a stranger's hat brim, asks to be set down at dusk, and escapes laughing into a mousehole.
5. Tom shelters in a snail shell, then overhears two thieves and decides to expose their plan.
6. At the parsonage, Tom shouts loudly through the window bars so the thieves flee and the maid wakes.
7. Tom sleeps in the barn hay, is accidentally swept up with cow feed, and the cow episode is shown as a comic cutaway instead of realistic danger.
8. Tom cries "No more hay"; the cow's fate stays entirely offscreen, and the wolf swallowing the hay bundle is staged as symbolic slapstick.
9. Tom tricks the wolf into his parents' pantry and makes enough noise to wake the household.
10. Tom is rescued and reunited with his parents; the wolf's defeat is non-graphic, with no blood, wounds, or visible cutting.

## Scene Plan: `grimm/the_table_the_ass_and_the_stick`

1. The eldest son feeds the family goat well, but the goat falsely claims hunger and the angry tailor drives the son away.
2. The second son repeats the careful feeding, and the goat's false complaint gets him driven away too.
3. The third son also feeds the goat well, but the same false complaint sends him from home.
4. The tailor feeds the goat himself, discovers she lied, regrets sending away his sons, shaves the goat's head as a comic mark, and sends her off.
5. The eldest son learns joinery, receives the wishing table, and travels happily with food wherever he rests.
6. At the inn, the wishing table feeds all the guests, and the greedy innkeeper secretly swaps it for an ordinary table.
7. The eldest son returns home, but the false table fails before the gathered relatives.
8. The second son learns milling, receives the gold-ass, and discovers it can make coins rain onto a cloth.
9. At the same inn, the innkeeper spies on the gold-ass and secretly swaps it for an ordinary donkey.
10. The second son returns home, but the false donkey fails before the relatives.
11. The third son learns turning, receives the cudgel in the sack, and learns how it protects him.
12. At the inn, the third son catches the greedy innkeeper and recovers the wishing table and gold-ass with comic justice.
13. The third son returns home with the recovered treasures and explains the cudgel to his father.
14. The gold-ass and wishing table finally work before the family, and the tailor retires his tools happily.
15. The shaven goat hides in a foxhole, and the fox and bear mistake her glowing eyes for a fierce beast.
16. A tiny bee exposes the frightened goat, who rushes away, and the foxhole is safe again.

## Scene Plan: `grimm/the_tailor_in_heaven`

1. Saint Peter guards the heavenly gate while the worn-out tailor begs to enter and is allowed to sit quietly behind the door.
2. The curious tailor explores heaven, discovers the golden chair and footstool, and climbs up to look down at earth.
3. The tailor sees wrongdoing below and throws the golden footstool down in anger, shown as a harmless falling star-like prop.
4. The Lord returns, notices the missing footstool, and questions Saint Peter and the tailor.
5. The tailor learns that judgment belongs to the Lord alone, leaves heaven again, and limps toward the merry soldiers' waiting place.

## Scene Plan: `grimm/clever_else`

1. Clever Else is praised for strange cleverness, Hans agrees to test her care, and she goes to the cellar with the beer jug.
2. Else sees the pickaxe above the beer cask, imagines a future child being hurt, and starts crying over the imagined misfortune.
3. The maid, boy, mother, father, and Hans all come down, join the cellar crying chain, and Hans decides to marry Else.
4. After marriage, Hans asks Else to cut corn, but she eats her stew in the field and falls asleep before doing the work.
5. Hans finds Else sleeping, gently covers her with a bird-net hung with little bells, and locks the house before returning to work.
6. Else wakes at dusk, hears the bells jingling, and becomes unsure whether she is really Clever Else.
7. Hans answers from inside that Else is already home, so the frightened Else wanders beyond the village and is not seen again.

## Scene Plan: `grimm/the_three_languages`

1. The young count studies with three masters and learns the languages of dogs, birds, and frogs while his father grows angrier.
2. The servants spare the youth in the forest, keep the deer proof offscreen, and the wandering youth reaches the fortress with the dangerous dog tower.
3. The youth understands the dogs, feeds them peacefully, learns about the enchanted treasure, and brings out the chest of gold so the district is freed.
4. On the road to Rome, the youth hears the frogs' prophecy, enters the church, and two white doves settle on his shoulders as a sign.
5. During the final ceremony, the youth is unsure what to say, but the two doves gently teach him every word.

## Scene Plan: `grimm/clever_hans`

1. Hans visits Grethel, receives a needle, sticks it in a hay cart, and his mother explains he should have pinned it to his sleeve.
2. Hans repeats the lesson too literally: the knife goes into his sleeve, and the young goat mistake is staged as safe pocket slapstick.
3. Hans drags bacon on a rope for the dogs to eat, then carries the calf on his head and gets kicked in comic confusion.
4. Grethel goes with Hans, but he treats the advice like animal-handling instructions and ties her with a loose ribbon near the rack before his mother corrects him.
5. Hans misunderstands "friendly eyes" as silly paper eye charms, the animals stay safe, and Grethel angrily breaks free while the bride question remains deliberately symbolic.

## Scene Plan: `grimm/the_girl_without_hands`

1. The poor miller meets a strange forest stranger, mistakes the apple tree for the promised thing, and signs the bargain.
2. The miller's wife sees the sudden wealth and realizes the bargain points to their daughter behind the mill.
3. Three years later, the pious daughter stands safely inside a chalk circle while the angry devil cannot approach her.
4. The devil's cruel demand is shown symbolically: the girl's sleeves are wrapped behind her, tears shine like pearls, and the broken contract loses its power.
5. The girl leaves home at sunrise, reaches the royal garden by moonlight, and the angel dries the moat so she can eat one pear.
6. The king and gardener discover the missing pear and plan to watch for the mysterious visitor.
7. At midnight, the king and priest meet the girl beneath the pear tree, and the king brings her to the palace with shining silver hands.
8. While the king is away, the young queen has a son, the sleepy messenger rests by a brook, and the devil swaps the letters.
9. The old queen mother refuses the false order and sends the queen and child away with sealed proof kept offscreen.
10. In the deep forest, the angel leads the queen and child to the little free house, where they are cared for and her natural hands are restored.
11. The king returns, learns the letters were forged, and vows to search the whole world for his wife and son.
12. After seven years of searching, the exhausted king reaches the forest house and sleeps with a handkerchief over his face.
13. The angel brings the queen and her son Sorrowful to the sleeping king, and the falling handkerchief reveals their bond.
14. The silver hands prove the miracle, the family returns to the palace, and the kingdom celebrates their renewed wedding.

## Skipped Stories

| Story | Reason | Next Action |
| --- | --- | --- |
| `grimm/hansel_and_gretel` | Chinese source text continues into an unrelated Brother-and-Sister-style fawn/king plot after the standard Hansel and Gretel material, so one shared picture-book sequence would misrepresent one language. | Revisit after the Chinese source is corrected or split into matching story content. |
| `grimm/the_elves` | English source contains first, second, and third elf stories, while the Chinese source only contains the first shoemaker tale, so a shared scene sequence would leave one language visually misaligned. | Revisit after the Chinese source is expanded or the English source is split to match the first tale only. |
| `grimm/godfather_death` | Chinese source currently contains only the opening godfather-selection section, while the English source continues through the full physician, princess, candle cavern, and ending plot. | Revisit after the Chinese source is completed or the English source is shortened/split to matching content. |
| `grimm/snow-white` | English source includes huntsman proof/eating-heart and red-hot-shoes death punishment, while the Chinese source omits or rewrites those violent beats and adds a softened closing. | Revisit only after bilingual source alignment or an approved retelling policy. |
| `grimm/rumpelstiltskin` | English source ends with self-tearing death, while the Chinese source has him pull free, run away, and never return. | Revisit only after bilingual source alignment or an approved retelling policy. |
| `grimm/frederick_and_catherine` | English source continues into the field-cutting, mistaken-identity, thieves, and turnip-field ending after the couple recover the gold, while the Chinese source stops at the gold recovery. | Revisit after the Chinese source is completed or the English source is shortened/split to matching content. |

## Scene Plan: `grimm/the_three_snake-leaves`

1. The poor son leaves home, earns the king's trust during a distant nonviolent campaign, and rises in the kingdom.
2. The princess explains her strange vow, the brave youth accepts it, and the castle holds a splendid wedding.
3. The young queen falls ill, and the grieving young king is sealed in the royal vault with candles, bread, wine, and a heavy door.
4. A green snake reveals the magic of three glowing leaves, and the young king uses them to wake the queen in warm golden light.
5. During a sea voyage, the queen and skipper's betrayal stays offscreen while the faithful servant lowers a small boat and rescues the young king with the leaves.
6. The old king reveals the hidden truth, the shocked queen asks for mercy, and justice is shown symbolically at sea while the restored king and faithful servant are safe.

## Scene Plan: `grimm/the_white_snake`

1. The wise king's secret covered dish tempts the curious servant, who tastes the white snake and suddenly understands sparrows outside the window.
2. The queen's missing ring is blamed on the servant, but he hears the ducks' clue and the ring is found in the kitchen so his innocence is restored.
3. The servant refuses a court reward, sets out to see the world, and kindly frees three fish trapped in reeds at a pond.
4. The servant steers away from the ant kingdom and later helps helpless young ravens in the forest, with the horse sacrifice kept offscreen and symbolized by travel supplies.
5. In a crowded city, the servant sees the princess and accepts the first hard task after the king's ring is thrown into the sea.
6. The grateful fish return with a mussel shell holding the golden ring, but the proud princess demands another task.
7. The princess scatters ten sacks of millet in the garden, and the grateful ant kingdom gathers every grain before sunrise.
8. The servant searches for the Tree of Life, the grateful ravens bring a golden apple, and the princess shares it with him so they live happily.

## Scene Plan: `grimm/the_straw_the_coal_and_the_bean`

1. The bean, straw, and coal escape the old woman's kitchen and meet safely beside the warm hearth.
2. The three little companions share how lucky they were and decide to travel together as friends.
3. At a brook, the straw stretches across like a bridge while the coal tiptoes nervously and the bean waits on the bank.
4. The mishap becomes gentle slapstick: splash and smoke stay in the background while a kind tailor sews a black seam on the smiling bean.

## Scene Plan: `grimm/the_fisherman_and_his_wife`

1. The fisherman and his wife live in a poor seaside hovel, and he catches the enchanted flounder in clear water.
2. The wife sends him back to ask for a cottage, and the sea turns green-yellow as the flounder grants the first wish.
3. The cottage becomes a cozy home with garden, ducks, fruit, and brassware, but the wife soon wants a stone castle.
4. The fisherman returns to darker purple-grey water, and the wife receives a grand castle full of servants, marble, and gardens.
5. The wife wants to be king, the sea grows grey and troubled, and the palace expands into a throne room of gold and diamonds.
6. The wife grows restless as king and demands to become emperor, while the fisherman visits a black foaming sea.
7. A red-blue tempest rises as the wife demands to become pope, then she appears in a grand candlelit ceremonial hall.
8. At restless dawn, the wife demands command over the sun and moon while the fisherman pleads for contentment.
9. The fisherman goes through the final dreadful storm to ask the flounder for power over the sun and moon.
10. The flounder sends them back to the old hovel, and the sea and sky quiet around the small house.

## Scene Plan: `grimm/the_gallant_tailor`

1. The little tailor buys a tiny portion of jelly from the market woman and spreads it on bread beside his sewing board.
2. Flies swarm the jelly bread, the tailor swats seven with a cloth, and he proudly sews the "Seven at one blow" belt as a comic misunderstanding.
3. The tailor leaves his workshop with cheese and a rescued bird in his pockets, setting out to seek his fortune.
4. On a mountain, the tailor meets a giant and shows the belt, causing the giant to mistake him for a mighty warrior.
5. The tailor outwits the giant in the cheese-versus-stone squeeze and bird-versus-thrown-stone contests.
6. The tailor tricks the giant during the tree-carrying task and the cherry-tree spring gag.
7. In the giant cave, the tailor sleeps safely in a corner while the oversized bed is comically smashed, and the giants flee when he appears alive.
8. At the king's palace courtyard, people read the belt and mistake the sleeping tailor for a great champion.
9. The king sends the tailor to face two destructive giants, promising the princess and half the kingdom.
10. The tailor tricks the two giants into fighting each other, with the aftermath shown symbolically through dust clouds and uprooted trees.
11. The tailor captures the unicorn gently when its horn sticks in a tree, using a rope and axe only to free it.
12. The tailor traps the wild boar in a chapel doorway/window gag and returns to claim the promised reward.
13. The wedding and final bedroom-plot scare are resolved when the tailor's loud sleep-boast makes the hidden guards flee.

## Scene Plan: `grimm/aschenputtel`

1. Cinderella's mother blesses her gently, the grave is shown through snow and spring, and her father remarries.
2. The stepfamily strips away Cinderella's fine clothes, sends her to the kitchen, and she rests sadly among the ashes.
3. Her father brings the hazel twig, Cinderella plants it at her mother's grave, and a white bird appears in the tree.
4. The royal festival invitation arrives, and helpful birds sort lentils from the ashes while the stepmother gives two impossible trials.
5. The first magical dress appears under the hazel tree, Cinderella dances with the prince, and escapes by the pigeon house.
6. The second brighter dress appears, Cinderella dances again, and hides from the prince by leaping into the pear tree.
7. The third radiant dress and golden slippers appear, the prince uses pitch on the stairs, and one slipper is left behind.
8. The first false bride tries the shoe, with the foot injury handled behind a closed door and the birds revealing the deception.
9. The second false bride tries the shoe, with the heel injury also kept symbolic before the birds reveal the deception again.
10. Cinderella is fetched from the kitchen, washes her face and hands, tries the slipper, and the prince recognizes her.
11. Cinderella rides away with the prince while doves in the hazel tree sing that the true bride has been found.
12. Doves perch on Cinderella's shoulders during the wedding procession, and justice is shown offscreen with solemn bird-and-lantern symbolism.

## Scene Plan: `grimm/the_riddle`

1. The prince and servant reach a dark forest cottage, and the kind maiden warns them while the witch's suspicious hearth glows inside.
2. The witch's parting drink breaks safely, poison danger is implied with symbolic warning steam, and the servant finds the raven clue.
3. At the forest inn, shadowy robbers gather around soup while the honest innkeeper's daughter later opens the treasure doors.
4. In the city, the proud princess announces the riddle challenge and the prince presents "One slew none, and yet slew twelve."
5. At night, the servant catches the spying maids by their cloaks, and the princess in a misty grey mantle learns the answer.
6. In court, three mantles prove the truth, and the grey mantle becomes a gold-and-silver wedding mantle.

## Scene Plan: `grimm/the_mouse_the_bird_and_the_sausage`

1. The mouse, bird, and sausage live happily together in a cozy cottage, each doing a useful household task.
2. Another bird makes the wood-gathering bird dissatisfied, and the three friends decide to swap jobs by drawing lots.
3. The sausage goes to gather wood, a dog carries it away like a bundled prop, and the bird complains while the danger stays offscreen.
4. The bird returns sadly, the mouse tries to cook like the sausage, and the pot accident is shown as steam and startled symbols.
5. The bird searches the smoky kitchen, scattered wood catches fire, and the bucket falls toward the well in a symbolic final mishap.

## Scene Plan: `grimm/mother_hulda`

1. The diligent girl works beside the well, loses her spindle, and falls through the well into a sunny flower meadow.
2. On the helpful path, the girl rescues loaves from a talking oven and shakes ripe apples into a neat heap.
3. At Mother Hulda's cottage, the big-toothed but kind old woman welcomes the girl, who shakes the bed so feathers fall like snow.
4. The homesick girl receives gold rain at the doorway, gets her spindle back, and returns home as the rooster announces her.
5. The lazy sister imitates the journey, with the thorn prick kept symbolic, then refuses to help the bread and apple tree.
6. At Mother Hulda's cottage, the lazy sister pretends to work at first but soon leaves the bed unshaken and the feathers still.
7. The doorway reward becomes harmless black pitch, and the rooster announces the sticky return as a cautionary ending.

## Scene Plan: `grimm/the_seven_ravens`

1. A tiny newborn sister lies in a cradle while seven brothers hurry to fetch baptism water and accidentally drop the jug into the well.
2. Their worried father speaks in anger, regrets it at once, and seven coal-black ravens swirl overhead as the brothers vanish by magic.
3. Years later, the sister overhears the truth, asks her parents, and secretly sets out with a ring, bread, water, and a little chair.
4. The tiny traveler reaches the world's edge, passes the fierce sun and chilly moon, and finds kind stars sitting on little chairs.
5. The morning star gives her a small golden key charm, but at the Glass Mountain gate the wrapped gift is missing.
6. The finger-key danger is shown symbolically as a glowing bandage/key charm; inside, a friendly dwarf sets seven plates and glasses while the sister leaves her ring.
7. Seven cute black ravens return, puzzle over the nibbled plates and cups, and the last raven discovers the ring.
8. The sister steps out, the ravens transform into chibi brothers, and the whole family reunites joyfully.

## Scene Plan: `grimm/little_red_cap`

1. Little Red Cap receives her red velvet cap, basket, cake, and wine while her mother warns her to stay on the path.
2. On the forest path, the first wolf politely questions Little Red Cap and tempts her with flowers and birds.
3. Little Red Cap gathers flowers while the wolf reaches grandmother's cottage and opens the latch.
4. The wolf takes grandmother's place offscreen, disguises himself, and Little Red Cap enters the strange room.
5. The famous big ears, eyes, hands, and mouth exchange ends with a comic jump from the bed.
6. The hunter hears snoring, finds the wolf, chooses rescue over a weapon, and Little Red Cap and grandmother come out alive.
7. Little Red Cap gathers smooth stones as props, the wolf is defeated offscreen, and the three share the safe lesson ending.
8. On another trip, a second wolf tries the same trick, but Little Red Cap stays on the road and grandmother locks the door.
9. The second wolf waits on the roof while Little Red Cap and grandmother fill the stone trough with sausage-scented water.
10. The sausage scent leads the second wolf into a slapstick slide into the trough, and Little Red Cap goes home safe.

## Scene Plan: `grimm/the_bremen_town_musicians`

1. The old donkey leaves the mill road and heads toward Bremen, dreaming of becoming a town musician.
2. The donkey meets the exhausted dog, invites him to join the music plan, and they walk on together.
3. The donkey and dog meet the unhappy cat, invite her to become a serenading musician, and she joins the road band.
4. The trio meets a loud rooster on a farm gate, and all four companions agree to travel as musicians.
5. Night falls in the forest; the rooster spots a distant light, and the four follow it toward a bright house.
6. At the house window, the animals see the robbers' table, stack into their famous tower, and perform a noisy concert that scares the robbers away.
7. The four friends enjoy the feast, put out the lights, and sleep in cozy places suited to each animal.
8. At midnight one robber returns, flees through comic animal surprises, tells a wild tale, and the four Bremen musicians happily keep the house.

## Scene Plan: `grimm/the_singing_bone`

1. The kingdom suffers under a huge wild boar, and the king announces a reward for whoever frees the land.
2. Two poor brothers accept the quest, enter the forest from opposite sides, and the pure-hearted younger brother receives a black magic spear from a little helper.
3. The younger brother calmly faces the wild boar with the magic spear and carries the defeated beast back toward the king, with danger shown symbolically.
4. At a merry house by the forest, the elder brother sees the younger brother's success, becomes jealous, and invites him in to rest.
5. At the dark bridge, the elder brother's betrayal is shown only through shadow and moonlit ripples, then he falsely claims the reward.
6. Years later, a shepherd finds a snow-white bone beneath the bridge, makes it into a horn mouthpiece, and the horn sings the hidden truth.
7. The shepherd brings the singing horn to the king, and the king understands the truth and orders the bridge ground examined.
8. The wicked brother's judgment is shown symbolically while the younger brother's remains are laid to rest in a beautiful churchyard tomb.

## Scene Plan: `grimm/the_devil_with_the_three_golden_hairs`

1. A lucky child is born, the disguised king hears the prophecy, and his parents reluctantly trust that good fortune will protect him.
2. The king sends the baby in a sealed box onto the river, but the box floats safely to a mill where the miller and his wife joyfully adopt him.
3. Years later the king recognizes the grown luck-child at the mill and gives him a dangerous sealed letter for the queen.
4. Lost in the night forest, the luck-child reaches a robbers' cottage, where an old woman warns him but lets him sleep safely.
5. The robbers read the cruel letter, feel pity, replace it with a wedding order, and send the boy on the right road.
6. The queen prepares the wedding, the prophecy comes true, and the angry king sends the luck-child to fetch three golden hairs from the devil.
7. On the road, the luck-child promises to solve the dry fountain, the leafless golden-apple tree, and the weary ferryman's question on his return.
8. At the soot-dark underworld doorway, the devil's grandmother kindly hides the luck-child as a tiny ant in her cloak and agrees to learn the answers.
9. The devil comes home, searches in comic suspicion, falls asleep, and the grandmother pulls the first golden hair to learn the dry fountain's secret.
10. The grandmother pulls the second golden hair and learns the golden-apple tree's secret from the devil's dream answer.
11. The third golden hair reveals how the ferryman can be freed; in the morning the grandmother restores the luck-child and gives him the three hairs.
12. On the return journey, the luck-child helps the ferryman, the golden-apple town, and the fountain town, receiving gold-laden donkeys as thanks.
13. The luck-child returns home with the hairs and treasure; the greedy king chases the river gold and is left ferrying as comic justice.

## Scene Plan: `grimm/the_louse_and_the_flea`

1. The louse and flea keep house in a tiny eggshell kitchen; the louse is startled by hot brewing bubbles and the flea cries out.
2. The room-door creaks in concern and the little broom begins to sweep after hearing the flea's sad news.
3. The broom sweeps frantically, and a little cart joins the chain by starting to run.
4. The running cart passes the ash heap, which flares up in clear but contained cartoon flames.
5. The little tree beside the ash heap shakes itself until leaves tumble down in a comic shower.
6. A girl with a water pitcher sees the shaking tree and becomes part of the growing chain of reactions.
7. The girl breaks the pitcher near the spring, and the spring begins to swell into a magical rush of water.
8. The spring's water becomes a symbolic flood that washes the whole chain away as a gentle storybook caution, with harm kept offscreen.

## Delegated Planning Notes

Explorer subagents split the next planning queue by story length instead of one agent handling the whole backlog.

| Story | Planned Scenes | Notes |
| --- | ---: | --- |
| `grimm/the_good_bargain` | 7 | Next queued story; needs sentence-level ranges for long dialogue sections |
| `grimm/the_wonderful_musician` | 5 | Use language-specific ranges because Chinese splits the opening wolf scene |
| `grimm/the_pack_of_ragamuffins` | 5 | Very dense two-paragraph story; sentence-level mapping required |
| `grimm/the_three_snake-leaves` | 6 | Ending and vault scenes need sentence-level mapping |
| `grimm/the_white_snake` | 8 | Next queued story; English has fewer, denser paragraphs than Chinese, so use language-specific ranges |
| `grimm/the_straw_the_coal_and_the_bean` | 4 | Short follow-up candidate; keep the comic ending non-graphic |
| `grimm/the_fisherman_and_his_wife` | 10 | Audit as a standalone story because repeated wish-cycle dialogue needs deliberate compression |
| `grimm/the_gallant_tailor` | 12-14 | Audit as a standalone story; long episodic plot with violence and range-mapping risk |
| `grimm/the_gallant_tailor` | 13 | Pre-audited for later queue; use comic trickster staging and keep fly, giant, unicorn, boar, and bedroom-plot danger symbolic/offscreen |
| `grimm/aschenputtel` | 12 | Audit as a standalone story; sanitize body-harm scenes and avoid unrelated visual adaptations |
| `grimm/the_riddle` | 6 | Dense paragraphs with poison and murder handling; audit before image generation |
| `grimm/the_mouse_the_bird_and_the_sausage` | 4 | Short candidate after audit-sensitive stories; tonal check only |
| `grimm/mother_hulda` | 7 | Friendly visual content, but Chinese paragraph split requires range audit |
| `grimm/the_twelve_brothers` | 10 | Shared beat mapping likely works, but verify Chinese compression |
| `grimm/the_brother_and_sister` | 12 | Use language-specific ranges for repeated hunt and midnight-visit beats |
| `grimm/rapunzel` | 8 | Watch chant lines and compressed ending in Chinese |
| `grimm/the_three_little_men_in_the_wood` | 10 | High English/Chinese compression mismatch; use language-specific ranges |
| `grimm/the_three_spinners` | 5 | Story beats align cleanly despite Chinese dialogue splits |
| `grimm/hansel_and_gretel` | 12 | Chinese translation appears to continue into extra unrelated material; audit before generating images |
| `grimm/the_devil_with_the_three_golden_hairs` | 13 | Subagent audit hit usage limit; continued with local sentence audit and language-specific ranges |
| `grimm/the_wedding_of_mrs_fox` | 7 | Wedding finale regenerated once because the first candidate made the bride look like a cat; final accepted set keeps fox bride/groom clear |
| `grimm/the_robber_bridegroom` | 8 | Violent source material required symbolic/offscreen staging; rejected animal-face drift for scenes 6 and 7 before connecting final human versions |
| `grimm/herr_korbes` | 4 | Short comic story; keep final comeuppance as harmless slapstick |
| `grimm/the_godfather` | 5 | Symbolic handling needed for death signs, dead fingers/heads wording, fish on fire, and horned godfather imagery |
| `grimm/frau_trude` | 4 | Explorer audit complete; use symbolic witch/fire staging only |
| `grimm/thumbling_as_journeyman` | 8 | Explorer audit used for final range mapping; rejected duplicate/oversized candidates before connecting assets |
| `grimm/fitchers_bird` | 8 | Explorer audit timed out; completed local range mapping with severe harm kept symbolic/offscreen |
| `grimm/the_almond_tree` | 12 | Explorer audit used for final range mapping; old scene 4 rejected because it showed the boy during an incompatible text beat |
| `grimm/old_sultan` | 6 | Explorer audit used for final range mapping; scene 5 regenerated to remove accidental humanization |
| `grimm/the_six_swans` | 11 | Explorer audit complete; avoid fire/execution imagery and render transformations symbolically |
| `grimm/sleeping_beauty` | 8 | Explorer audit complete as next follow-up candidate |
| `grimm/godfather_death` | skip | Chinese source incomplete compared with English full plot |
| `grimm/the_elves` | skip | English and Chinese sources do not cover the same story set |
| `grimm/the_robber_bridegroom` | 6-9 | Explorer audit delegated for range mapping and non-graphic symbolic staging |
| `grimm/herr_korbes` | compact | Explorer audit delegated as a short follow-up candidate |
| `grimm/the_little_peasant` | 8 | 2026-07-02 explorer audit: bilingual source complete enough; soften cow-hide, adult-secret, death-sentence, barrel, drowning, and mass-punishment beats into child-safe comic caution |
| `grimm/the_queen_bee` | 6 | 2026-07-02 explorer audit: complete enough; protect ants, ducks, and bees; enchanted castle tasks align despite Chinese segmentation |
| `grimm/the_three_feathers` | 6 | 2026-07-02 explorer audit: complete enough; toad helpers, carpet, ring, turnip coach, and final leap can be staged as safe slapstick |
| `grimm/the_golden_goose` | 7 | 2026-07-02 explorer audit: complete enough; elder brothers get only comic bandages, stuck-together parade remains harmless |
| `grimm/jorinda_and_joringel` | 5 | 2026-07-02 explorer audit: complete enough; keep witch, transformation, and bird cages airy, magical, and non-horror |
| `grimm/the_three_children_of_fortune` | 5 | 2026-07-02 explorer audit: complete enough but condensed; handle death, drowned kittens, mice, scythe/cannon/fire as symbolic tool-and-slapstick beats |
| `grimm/six_soldiers_of_fortune` | 6 | 2026-07-02 explorer audit: complete enough; make war, beheading stakes, hot-room trap, rifle, and cavalry danger symbolic/comedic |
| `grimm/the_wolf_and_the_man` | 4 | 2026-07-02 explorer audit: complete enough; hunter conflict should be comic slapstick with no gore or weapon close-ups |
| `grimm/the_wolf_and_the_fox` | 4 | 2026-07-02 explorer audit: complete enough; keep theft consequences and wolf ending stylized/offscreen |
| `grimm/gossip_wolf_and_the_fox` | 4 | 2026-07-02 explorer audit: mostly complete; caustic splash should read as harmless steam/slapstick |
| `grimm/the_fox_and_the_cat` | 3 | 2026-07-02 explorer audit: complete enough; depict chase/capture only, not biting or death |
| `grimm/the_pink` | 8 | 2026-07-02 explorer audit: complete enough but highly sensitive; final implementation expanded to 8 scenes for safer magical-symbolic framing of false accusation, tower, animal proof, punishments, and deaths |
| `grimm/the_old_man_and_his_grandson` | 4 | 2026-07-02 explorer audit: complete enough; Chinese uses more paragraphs than English, render elder neglect with dignity and no humiliation |
| `grimm/the_water-nix` | 5 | 2026-07-02 explorer audit: complete enough; English is one long paragraph, keep well/capture/chase child-safe and clarify brush/comb/mirror magic |
| `grimm/the_death_of_the_little_hen` | 7 | 2026-07-02 explorer audit: complete enough but high adaptation risk; use gentle symbolic grief, no choking close-ups, drowning, or dead bodies |
| `grimm/brother_lustig` | 11 | 2026-07-02 explorer audit: complete enough; long EN blocks, make war, resurrection, devils, hell, and hammering comic/offscreen |
| `grimm/gambling_hansel` | 8 | 2026-07-02 explorer audit: complete enough; avoid glamorizing gambling, render Death/hell/devils/final soul imagery symbolically |
| `grimm/hans_in_luck` | 10 | 2026-07-02 explorer audit: complete enough; use each trade as scene unit and soften falls, kicks, butcher/slaughter talk, and heavy-stone hazard |
| `grimm/hans_married` | 4 | 2026-07-02 explorer audit: complete enough; paragraphing diverges, preserve patches-as-clothes-and-fields joke without humiliating marriage bargain |
| `grimm/the_gold-children` | 8 | 2026-07-02 explorer audit: complete enough; choose one life-flower visual despite lily/lotus mismatch, keep fish cutting, robbers, threats, hunting, dog, witch, and petrification symbolic |
| `grimm/the_fox_and_the_geese` | 3 | 2026-07-02 explorer audit: complete enough; split paragraph 1 internally and render fox threat as comic suspense with lively geese |
| `grimm/the_poor_man_and_the_rich_man` | 8 | 2026-07-02 explorer audit: complete enough; show traveler respectfully, soften horse collapse, wife-on-saddle, anger, and class contrast |

## Scene Plan: `grimm/the_three_spinners`

1. The mother is ashamed to admit her daughter is lazy and tells the passing queen that the girl spins too much, so the queen takes the girl to the castle.
2. The queen shows the girl three rooms full of flax, the girl weeps in panic, and three unusual spinners offer help in exchange for a wedding invitation.
3. The three spinners secretly finish all the flax while the girl hides them from the queen and shows only the growing heaps of yarn.
4. The wedding is arranged, the girl asks to invite her three cousins, and the strange spinners arrive at the feast.
5. The prince asks about the spinners' broad foot, hanging lip, and broad thumb, learns that spinning caused them, and declares his bride will never spin again.

## Scene Plan: `grimm/the_three_little_men_in_the_wood`

1. The widow sends her marriage promise through the man's daughter, and the father uses the leaky-boot water test before the wedding.
2. The stepmother turns cruel and sends the kind girl into deep winter wearing a paper frock to find strawberries.
3. The kind girl reaches the little forest house, greets the three little men politely, warms herself, and shares her bread.
4. After sweeping snow from the back door, she finds red strawberries and returns home as gold falls from her mouth.
5. The jealous stepsister goes to the forest in a warm fur coat, refuses to share, rejects the broom, and returns with toads springing from her words.
6. The stepmother sends the good girl to rinse yarn at a frozen river, where the king finds her and brings her to the castle.
7. After the queen has a baby, the stepmother and daughter trick the castle and put the false queen in bed; the river danger stays offscreen.
8. At night, the kitchen-boy sees the duck-shaped queen arrive, ask about the king and baby, and tenderly care for the child.
9. The kitchen-boy tells the king, who follows the duck's instruction and restores the true queen with three ceremonial sword waves.
10. At the baptism, the king reveals the truth and justice is handled offstage while the queen, child, and king remain safe.

## Scene Plan: `grimm/rapunzel`

1. A longing couple looks into the witch's walled rampion garden, and the husband is caught after climbing in for the greens.
2. The witch claims the newborn baby, names her Rapunzel, and carries her away under a promise to care for her.
3. Twelve-year-old Rapunzel lives in a doorless forest tower, letting down her golden hair when the witch calls.
4. A young prince hears Rapunzel singing, searches for a door, and secretly watches the witch climb the golden hair ladder.
5. The prince calls from below, climbs to Rapunzel, wins her trust, and they plan a silk-rope ladder for escape.
6. Rapunzel accidentally reveals the visits, and the witch angrily cuts the braid and sends Rapunzel to a lonely wilderness.
7. The witch tricks the prince with the cut braid; after a thorny fall, he wanders sadly through the forest.
8. Years later, Rapunzel and the prince reunite in the wilderness with their twins, her tears restore his sight, and the family returns home happily.

## Scene Plan: `grimm/the_brother_and_sister`

1. The mistreated brother and sister leave their stepmother's house, travel through rain and fields, and sleep inside a hollow tree.
2. The thirsty brother searches for water while the sister hears the first two enchanted brooks warn of tiger and wolf transformations.
3. At the third brook, the brother drinks despite the warning and becomes a gentle fawn; the sister ties her golden girdle around his neck.
4. The sister and fawn find an empty little forest house and build a quiet life with moss bedding, berries, roots, nuts, and fresh grass.
5. The king's hunt begins; the fawn longs to join it and returns at night using the secret words, "Little sister, let me in."
6. On the second hunt the fawn is lightly wounded, and a hunter follows him home and learns the secret knock.
7. On the third hunt, the king uses the secret words, meets the sister, promises the fawn may stay, and brings them to the castle.
8. The sister becomes queen, the fawn plays in the castle garden, and the jealous stepmother begins plotting with her own daughter.
9. After the queen gives birth, the witch disguises herself, tricks the queen into the bath room, and places the false queen in the bed.
10. The true queen silently visits the nursery at midnight, nurses her baby, comforts the fawn, and repeats her sorrowful verse.
11. The king keeps watch, recognizes his true wife, and she returns to life and tells him the witch's trap.
12. Justice is handled offstage, the spell breaks, the fawn becomes the brother again, and the brother and sister live happily together.

## Scene Plan: `grimm/the_pack_of_ragamuffins`

1. A cock and hen eat nuts on the hill, build a tiny nutshell carriage, and argue over who should pull it home.
2. A duck confronts them at the nut hill, loses a slapstick quarrel, and ends up pulling the carriage while the cock drives.
3. A thin pin and needle ask to ride in the carriage, and the whole group reaches an inn where the host reluctantly lets them stay.
4. At dawn, the cock and hen eat the egg, hide the needle in the chair and the pin in the towel, and escape while the duck swims away.
5. The innkeeper is pricked by the pin, startled by the eggshell, and poked by the hidden needle, then vows never to host ragamuffins again.

## Scene Plan: `grimm/the_twelve_brothers`

1. The king shows the queen twelve small coffins, while the queen grieves over the fate planned for her sons if the next child is a girl.
2. Benjamin learns the secret, the queen tells the brothers to watch for a white or red flag, and the twelve sons flee toward the forest.
3. The red flag rises from the castle tower, and the brothers settle in a dark enchanted hut deep in the forest.
4. Years later, the princess with the golden star finds the twelve shirts and coffins, then leaves the palace to seek her brothers.
5. The princess reaches the enchanted hut and recognizes Benjamin, who hides her safely beneath a tub before the older brothers return.
6. Benjamin reveals their sister, the brothers embrace her, and the household becomes peaceful with the princess helping at the hut.
7. The princess plucks twelve white lilies from the garden, and the brothers transform into twelve ravens as the hut vanishes.
8. An old woman explains the seven-year silence, and the princess climbs a high tree to spin without speaking or laughing.
9. A hunting king finds the silent princess in the tree, marries her, and later his mother slanders the queen until a courtyard fire is prepared.
10. At the last moment the seven years end, twelve ravens return as brothers, the fire is put out, and the queen can finally tell the truth.

## Scene Plan: `grimm/the_wonderful_musician`

1. A wandering chibi musician grows bored in the forest, plays his fiddle, and attracts a wolf who wants music lessons.
2. The musician tricks the wolf into putting its front paws in a hollow oak cleft and wedges them there before walking on.
3. The musician plays again and tricks a fox by tying its paws to two bent hazel branches that spring upward.
4. The musician plays a third time and tells a hare to run around an aspen until the string winds tight around the trunk.
5. The wolf frees itself, releases the fox and hare, and the angry animals chase the musician, but a kind woodcutter with an axe protects him and the animals run away.

## Scene Plan: `grimm/the_good_bargain`

1. A peasant sells his cow for seven thalers, argues with frogs at a pond, and throws the coins into the water for them to count.
2. The peasant leaves butchered cow meat with barking dogs at the town gate, treating the large hound as the guarantor.
3. After three days, the butcher drives him away, so the peasant complains at court and makes the princess laugh.
4. The peasant refuses the princess as a bride; the king changes the reward to five hundred counted coins.
5. A sentry and a money changer claim shares of the promised reward, then receive the king's counted blows instead.
6. The peasant fills his pockets from the treasury, counts money at the inn, and the money changer reports his grumbling.
7. The money changer lends the peasant a coat for court; the peasant turns the accusation around and goes home with coat and money.

## Scene Plan: `grimm/faithful_john`

1. The dying old king entrusts the young prince to Faithful John and warns him about the forbidden portrait room.
2. Faithful John shows the young king the palace, but the young king insists on opening the room with the portrait.
3. The young king sees the princess of the Golden Dwelling in the portrait, faints, and declares he must seek her.
4. Faithful John prepares golden vessels, animals, and treasures, then sails with the young king disguised as merchants.
5. Faithful John meets the maid at the golden palace well and uses the golden wares to reach the princess.
6. The princess boards the ship, discovers the ship has sailed, and the young king reveals his royal identity and love.
7. Faithful John hears three ravens predict the chestnut horse, burning wedding garment, and queen's collapse.
8. At landing, Faithful John stops the dangerous chestnut horse while jealous servants accuse him.
9. In the palace, Faithful John burns the dangerous golden-silver wedding garment.
10. At the wedding dance, the queen collapses and Faithful John saves her, but the king misunderstands and imprisons him.
11. At the gallows, Faithful John explains the raven prophecy and turns into stone after proving his loyalty.
12. The grieving king keeps the stone statue beside his bed; later the statue speaks while the twins play nearby.
13. The king prepares the terrible sacrifice, but Faithful John revives before harm is shown and the twins remain safe.
14. The queen accepts the truth, Faithful John and the children emerge from hiding, and the family is reunited.

## Scene Plan: `grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was`

1. The younger son sits by the hearth, confused by everyone talking about fear and wanting to learn how to shudder.
2. The sexton and father arrange a lesson, and the boy climbs the dark church tower at midnight.
3. The white "ghost" on the stairs is pushed down, and the father angrily sends the boy away.
4. The boy leaves with fifty thalers and accepts advice to spend the night under the gallows.
5. He warms the seven hanged men by the fire, grows annoyed, hangs them back, and still feels no fear.
6. A waggoner brings him to an inn where the haunted castle and the king's reward are described.
7. The king grants three lifeless tools, and the boy settles by the castle fire with a cutting-board and lathe.
8. Two black cats ask to play cards; he clamps their paws, trims the joke too far, and throws them out.
9. More black cats and black dogs with glowing chains swarm the room, then a wild rolling bed carries him through the castle.
10. The next morning he is alive and still unafraid, while the king and innkeeper stare in disbelief.
11. On the second night, half-men tumble down the chimney and play nine-pins with bones and skulls.
12. On the third night, coffin bearers and a dead man fail to frighten him in the English source while the Chinese text moves into the final night.
13. A huge white-bearded old man challenges the boy and leads him through dark passages to a forge.
14. The boy traps the old man's beard in a split anvil, wins the treasure, and breaks the castle spell.
15. The wedding is celebrated, but the young husband still complains that he has never learned to shudder.
16. His wife and maid pour cold water and fish over him in bed, and he finally cries that he knows what fear is.

## Scene Plan: `grimm/our_ladys_child`

1. A poor woodcutter entrusts his young daughter to a radiant motherly lady in the forest.
2. The girl grows in a bright heavenly garden and receives the keys to thirteen doors.
3. The girl opens the forbidden door, sees blazing golden light, and her finger turns gold.
4. The lady returns, sees the golden finger, and the girl is sent down to a lonely wilderness.
5. Years later, a king finds the silent maiden beside a hollow tree and brings her to the palace.
6. The queen refuses to confess, and her first two babies are carried safely away by the radiant lady.
7. The lady shows the queen her two sons in heaven and asks one last time for the truth.
8. At the trial fire, the queen finally confesses; rain falls, the children return, and forgiveness restores her voice.

## Scene Plan: `grimm/cat_and_mouse_in_partnership`

1. The cat convinces the mouse to live together, and they buy a jar of lard for winter.
2. The cat lies about a christening, sneaks to the church, and eats the top layer of lard.
3. The cat makes a second excuse and eats half of the jar.
4. The cat makes a third excuse and eats the jar completely empty.
5. In winter, the mouse discovers the empty jar and realizes the cat's betrayal.

## Scene Plan: `grimm/the_frog_king_or_iron_henry`

1. The princess plays with a golden ball by the deep forest well, then loses it in the water.
2. The frog appears from the well and bargains for friendship, meals, and a place beside the princess.
3. The frog retrieves the golden ball, but the princess runs back to the palace and forgets him.
4. The frog knocks at the palace door; the king tells the frightened princess to keep her promise.
5. The frog joins the princess at the royal table and asks to sleep in her room.
6. The angry princess throws the frog, and he transforms into a smiling prince.
7. The prince's carriage arrives with faithful Iron Henry waiting behind it.
8. On the road, Iron Henry's heart bands snap open with joy as the prince returns home.

## Verification Log

| Story | Verification |
| --- | --- |
| `grimm/the_frog_king_or_iron_henry` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` |
| `grimm/cat_and_mouse_in_partnership` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` |
| `grimm/our_ladys_child` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction and mobile overflow checks |
| `grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction and mobile overflow checks |
| `grimm/faithful_john` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_good_bargain` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_wonderful_musician` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_twelve_brothers` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_pack_of_ragamuffins` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_brother_and_sister` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/rapunzel` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_little_men_in_the_wood` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_spinners` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_snake-leaves` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_white_snake` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_straw_the_coal_and_the_bean` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_fisherman_and_his_wife` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_gallant_tailor` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/aschenputtel` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_riddle` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_mouse_the_bird_and_the_sausage` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/mother_hulda` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_seven_ravens` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/little_red_cap` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_bremen_town_musicians` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_singing_bone` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_devil_with_the_three_golden_hairs` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_louse_and_the_flea` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_girl_without_hands` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/clever_hans` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_languages` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/clever_else` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_tailor_in_heaven` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_table_the_ass_and_the_stick` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/tom_thumb` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_wedding_of_mrs_fox` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_robber_bridegroom` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/herr_korbes` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_godfather` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/frau_trude` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/thumbling_as_journeyman` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/fitchers_bird` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_almond_tree` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/old_sultan` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_six_swans` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/sleeping_beauty` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/fundevogel_bird-foundling` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/king_thrusbeard` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_knapsack_the_hat_and_the_horn` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/roland` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_two_brothers` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 20 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_little_peasant` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_queen_bee` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_feathers` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_golden_goose` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 7 image-load checks, and desktop/mobile overflow checks |
| `grimm/all-kinds-of-fur_allerleirauh` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 10 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_rabbits_bride` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_twelve_huntsmen` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/jorinda_and_joringel` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_three_children_of_fortune` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 5 image-load checks, and desktop/mobile overflow checks |
| `grimm/six_soldiers_of_fortune` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_wolf_and_the_man` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_wolf_and_the_fox` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/gossip_wolf_and_the_fox` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_fox_and_the_cat` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 3 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_pink` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 8 image-load checks, and desktop/mobile overflow checks |
| `grimm/clever_grethel` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 6 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_old_man_and_his_grandson` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 4 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_water-nix` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 5 image-load checks, and desktop/mobile overflow checks |
| `grimm/the_death_of_the_little_hen` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 7 image-load checks, and desktop/mobile overflow checks |
| `grimm/brother_lustig` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 11 image-load checks, and desktop/mobile overflow checks |

| `grimm/gambling_hansel` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |

| `grimm/hans_in_luck` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |

| `grimm/hans_married` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |

| `grimm/the_gold-children` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |

| `grimm/the_fox_and_the_geese` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |

| `grimm/the_poor_man_and_the_rich_man` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, image-load checks, and desktop/mobile overflow checks |
| `grimm/the_singing_springing_lark` | `npm run lint`, `npm run data:check`, `npm run build`, Playwright production smoke on `127.0.0.1:3001` with zh/en full-text reconstruction, 12 image-load checks, and desktop/mobile overflow checks |

## Issues And Resolutions

| Issue | Resolution |
| --- | --- |
| Early picture-book layout mixed full articles under illustrations. | Reworked story pages so source text is integrated into illustration scenes only. |
| Long scene text distorted layout and cropped images. | Rebuilt desktop scenes as stable spread cards with 4:3 contained images and independent text panels; mobile stacks safely. |
| Scene text could drift from image meaning. | Added `textRanges` metadata so each illustration consumes the matching original paragraph or sentence range. |
| `grimm/the_frog_king_or_iron_henry` has long opening text beside the first image. | Kept 8-scene structure, verified image remains complete with 4:3 `contain`; future pass can add extra art if stricter visual balance is needed. |
| Chinese and English sentence counts can diverge inside the same story paragraph. | Added language-specific scene ranges so picture-book text can stay complete and semantically aligned in both languages. |
| `grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was` has 103 Chinese text lines but only 12 English paragraphs, plus an English coffin episode not mirrored in Chinese. | Added `paragraphEnd` support and language-specific ranges so both language versions remain complete without forcing mismatched scene text. |
| `grimm/faithful_john` scene 10 drifted into ornate paper-texture/watercolor-like rendering. | Rejected that image and regenerated a simpler flat cel-style version before connecting assets. |
| `grimm/faithful_john` scene 13 inherited goat-like child features from accepted goat reference imagery. | Rejected that image and regenerated with explicit human-twin constraints before connecting assets. |
| Chinese picture-book text comparison showed extra characters during verification. | Confirmed the difference was only sentence-split whitespace inserted by rendering; adjusted verification to compare Chinese text whitespace-insensitively. |
| `grimm/the_good_bargain` initially appeared to render as a normal reader during browser verification. | Confirmed the fresh static segment contained picture-book metadata, found a stale `next start -p 3001` process serving old output, stopped it, and reran verification successfully. |
| `grimm/the_wonderful_musician` scene 5 first pass did not show the woodcutter's axe clearly enough. | Regenerated only scene 5 with the axe held visibly downward, replaced the WebP, and rechecked the contact sheet before validation. |
| `grimm/the_brother_and_sister` contains direct danger and punitive ending details in source text. | Kept the source text complete, but staged the illustrations as symbolic, child-friendly scenes with danger and justice handled offscreen. |
| `grimm/rapunzel` first tower prompt was rejected and two generated scenes had visual mismatches. | Retried the prompt without age-sensitive wording, discarded the tower-with-door and proportion-drift images, and connected only the approved eight-scene set. |
| `grimm/the_three_little_men_in_the_wood` contains river harm and punitive barrel details in the source ending. | Preserved the source text but kept river danger and punishment offscreen, focusing the final art on restoration, baptism, and safe family reunion. |
| `grimm/the_three_spinners` relies on exaggerated body features for its comic resolution. | Drew the spinners as friendly, dignified fairy-tale helpers and kept the humor focused on the spinning task rather than mockery. |
| `grimm/hansel_and_gretel` translation audit found mismatched source content. | Recorded the story as skipped instead of generating misleading bilingual picture-book scenes, then moved on to the next planned story. |
| `grimm/the_three_snake-leaves` includes burial, death, betrayal, and sea punishment details. | Kept the source text complete, but staged the illustrations as symbolic child-friendly scenes with magic leaves, rescue, and offscreen justice. |
| `grimm/the_white_snake` includes duck, horse, execution-threat, drowning-threat, and starving-raven details. | Preserved the source text while drawing the risky moments as softened clues, symbolic supplies, and friendly animal helpers without graphic harm. |
| `grimm/the_straw_the_coal_and_the_bean` ends with burning, falling into water, and the bean splitting in the source. | Drew the ending as gentle slapstick with splash and smoke symbols, then focused the final art on the tailor kindly sewing the bean's black seam. |
| `grimm/the_fisherman_and_his_wife` repeats escalating wish cycles across highly mismatched English/Chinese paragraph splits. | Collapsed the cycle into 10 semantic scenes, used language-specific paragraph ranges, and kept storms decorative rather than frightening. |
| `grimm/the_gallant_tailor` includes swatted flies, giant fights, animal captures, and a bedroom-plot threat in the source. | Preserved the source text while keeping risky moments symbolic, comic, and offscreen; regenerated scenes with pseudo-text risk before connecting the final assets. |
| `grimm/aschenputtel` includes mother-death, foot-injury, and eye-punishment details in the source. | Preserved the source text while illustrating death gently, keeping shoe injuries behind doors with symbolic cues, and showing final justice only through distant wedding-procession symbolism. |
| `grimm/the_riddle` includes poison, robber, execution-stake, and night-spying danger in the source. | Preserved the source text while redrawing poison and robber scenes as harmless mystery symbols and staging the cloak scene with distance and no punishment details. |
| `grimm/the_mouse_the_bird_and_the_sausage` includes animal/food deaths, fire, and drowning in the source. | Preserved the source text while depicting the story as symbolic kitchen slapstick with the sausage carried as a bundle, the mouse safely beside steam, and the bird away from the well. |
| `grimm/mother_hulda` includes finger blood, well-jump danger, frightening teeth, and pitch punishment in the source. | Preserved the source text while using red thread symbolism, a glowing well portal, friendly Mother Hulda expressions, and harmless cartoon pitch. |
| `grimm/the_seven_ravens` includes a curse, fierce celestial journey, and finger-key detail in the source. | Preserved the source text while staging the curse as regretful magic, celestial danger as symbolic faces, and the finger-key as a glowing bandage/key charm with no wound. |
| `grimm/little_red_cap` includes wolf swallowing, hunter rescue, scissors/stones, and trough danger in the source. | Preserved the source text while staging swallowing and rescue as offscreen storybook magic, keeping tools as props, and treating the second wolf's trough ending as slapstick. |
| `grimm/the_bremen_town_musicians` includes threats to the animals, robbers, broken glass, and comic animal attacks in the source. | Preserved the source text while illustrating the animals as dignified companions, treating the robbers as bumbling figures, and staging the night scare as theatrical slapstick without injury or weapons. |
| `grimm/the_singing_bone` includes wild-boar harm, murder, bones, skeleton discovery, drowning punishment, and burial in the source. | Preserved the source text while illustrating danger, betrayal, truth, justice, and burial through distant silhouettes, blue scarf clues, a glowing horn charm, and peaceful churchyard symbolism. |
| `grimm/the_devil_with_the_three_golden_hairs` includes child endangerment, a lethal letter, robbers, hell/devil imagery, animal-killing answers, and ferry punishment in the source; the delegated audit also hit usage limits. | Preserved the source text while staging danger through safe river rescue, a blank sealed letter, merciful robbers, cozy cartoon underworld scenes, nonviolent clue medallions, and distant comic ferry justice; completed the range audit locally after closing the failed subagent. |
| `grimm/the_louse_and_the_flea` ends with burning, a broken pitcher, and everyone drowned in the source. | Preserved the source text while drawing the chain reaction as animated household slapstick, contained decorative flames, rounded pottery pieces, and a symbolic bubble-and-leaf-boat flood. |
| `grimm/the_girl_without_hands` includes hand mutilation, forged lethal letters, animal proof, exile, and prolonged separation in the source. | Preserved the source text while illustrating the dangerous material through chalk-circle protection, wrapped sleeves, pearl-like tears, blank sealed letters, a closed proof box, silver mitten-like hands, and a warm family reunion with no gore or explicit harm. |
| `grimm/clever_hans` includes animal harm, coercive tying, an eye-mutilation gag, and mismatched English/Chinese ending direction; the first generated scene also came back as four comic panels, and English page verification initially missed the final paragraph because app paragraph splitting differs from blank-line planning. | Preserved the source text while drawing the story as safe slapstick with a happy goat, friendly dogs, a harmless calf kick, a loose ribbon, and paper eye charms; rejected the panel-style image, regenerated scene 1 as a single illustration, and remapped English ranges to the app's real paragraph indexes before revalidating. |
| `grimm/the_three_languages` includes a father ordering his son's death, deer proof, dangerous tower dogs, and religious ceremony details in the source. | Preserved the source text while staging the servants' mercy, closed proof satchel, living deer silhouette, friendly understood dogs, blank books, and gentle dove guidance without gore, animal harm, readable ritual text, or frightening imagery. |
| `grimm/clever_else` includes imagined child harm, a whole-family panic chain, a bell bird-net, identity confusion, and a lonely disappearance in the source. | Preserved the source text while keeping the imagined danger in a protective thought vignette, drawing the cellar panic as comic tears, showing the bird-net as a loose jingling blanket, and ending with a soft moonlit departure instead of horror. |
| `grimm/the_tailor_in_heaven` includes religious figures, accusations of theft, worn feet, a golden footstool thrown from heaven, and expulsion from heaven in the source. | Preserved the source text while drawing the heavenly setting as gentle cloud fantasy, keeping the footstool as a harmless falling-star prop that hits no one, avoiding readable symbols or frightening judgment, and ending with a comic farewell. |
| `grimm/the_table_the_ass_and_the_stick` includes repeated unjust banishment, animal deception, coin-producing donkey humor, cudgel punishment, and foxhole fright in the source; two generated candidates also contained an arrow/diagram mark and an unrelated winged figure. | Preserved the source text while staging punishments as harmless scolding or slapstick, drawing the donkey treasure as clean sparkling coins, keeping the cudgel scene comic rather than violent, rendering the foxhole ending as a silly forest scare, and rejecting the two off-style candidates before connecting the final image set. |
| `grimm/tom_thumb` includes child-sale framing, burglary, swallowing by cow and wolf, animal deaths, tools, and cutting-open rescue in the source; the English source also has missing-space typos that sentence slicing initially changed during reconstruction. | Preserved the source text while drawing Tom as confident and in control, staging theft as an anti-theft prank, rendering cow and wolf interiors as symbolic cartoon cutaways without body horror, keeping deaths and cutting offscreen, regenerating the final reunion to remove an ambiguous grey bundle, and updating sentence range rendering to preserve exact source spacing. |
| `grimm/the_wedding_of_mrs_fox` includes death pretense, cudgel/chasing language, repeated suitor rejection, and a first generated finale that confused the bride with Miss Cat. | Preserved the source text while staging death as pretend-sleeping, replacing cudgel violence with broom-like slapstick, keeping suitor rejection as comic parades, and regenerating the finale so the accepted couple are clearly foxes in red-stockings wedding imagery. |
| `grimm/the_elves` translation audit found the English file contains three elf tales while the Chinese file contains only the shoemaker tale. | Recorded the story as skipped instead of generating a misleading bilingual sequence, then moved on to `grimm/the_robber_bridegroom`. |
| `grimm/the_robber_bridegroom` includes murder, body-harm, cannibal imagery, robber violence, and execution in the source; two generated safe-scene candidates also drifted into animal-faced characters. | Preserved the source text while keeping all dangerous events offscreen as ring clues, shadow silhouettes, colored cups, seed trails, testimony, and lawful escort; rejected the animal-face drift candidates and regenerated scenes 6 and 7 with explicitly human characters before connecting assets. |
| `grimm/herr_korbes` ends with a chain of painful slapstick and implied death in the source. | Preserved the source text while drawing the travelers as a comic animal-and-object troupe, making pin and needle tiny non-piercing characters, keeping the hearth controlled, and staging the ending as stars, swirls, and dust clouds without injury or death imagery. |
| `grimm/the_godfather` includes death-standing signs, dead fingers and heads, fish in a pan, and horned-godfather imagery in the source. | Preserved the source text while drawing death signs as glowing markers, fingers as root vegetables, heads as cabbages, fish as lively magical props, and horns as a theatrical shadow rather than horror or demonic imagery. |
| `grimm/godfather_death` bilingual audit found the Chinese source stops after the opening godfather-selection section while the English source continues through the full story. | Recorded the story as skipped instead of creating an English-only or fallback-misaligned bilingual picture book, then moved on to `grimm/frau_trude`. |
| `grimm/frau_trude` includes child disobedience, witch reveal, transformation, and fire danger in the source. | Preserved the source text while drawing the warning and cottage scenes as safe chibi mystery, using profession-coded silhouettes without weapons, and representing the ending through a sparkling wooden block plus contained hearth glow with no child shown in flames or pain. |
| `grimm/thumbling_as_journeyman` includes theft framing, tool danger, cow and sausage-workshop danger, fox/fowl bargain, and tiny-hero physical peril. | Preserved the source text while drawing robbers as bumbling cautionary figures, tools as toy-like or unused, cow and workshop episodes as symbolic hay/smoke slapstick, fox bargaining as non-predatory, and homecoming as a safe thumb-sized reunion; regenerated scene 4 to remove duplicate hero/question-mark symbols and regenerated scene 8 to restore tiny scale. |
| `grimm/fitchers_bird` includes abduction, dismemberment/body-horror, blood/egg tests, skull decoy, and revenge-by-fire details in the source; the delegated audit also timed out. | Preserved the source text while staging danger through baskets, keys, eggs, closed forbidden doors, restoration sparkles, gold-hidden rescue, flowered papier-mache mask props, feather disguise, and distant window glow; rejected the first final-scene candidate because the roof fire and skull-like decoy were too explicit, then regenerated a no-skull/no-flame rescue ending. |
| `grimm/the_almond_tree` includes child death, body-horror, cooking/cannibal implications, grief, bird transformation, millstone justice, and family restoration in the source. | Preserved the source text while using almond blossoms, apples, closed chest, white handkerchief, covered soup bowl, golden bird, chain, red shoes, resting millstone, distant smoke/shadow, and peaceful meal imagery; rejected the first kitchen scene because it showed the boy during a text beat where he should not appear. |
| `grimm/old_sultan` includes old dog abandonment, staged baby rescue, sheepfold retaliation, and dog/wolf challenge details. | Preserved the source text while avoiding weapons, making the baby a calm bundled prop, turning sheepfold conflict into straw-and-dust slapstick, and staging the cat-tail sword misunderstanding and boar/wolf panic as harmless animal comedy; regenerated scene 5 after a candidate humanized the animals. |
| `grimm/the_six_swans` includes transformation, enforced silence, false child-taking accusations, an execution threat, and final punishment in the source. | Preserved the source text while illustrating transformation as sparkling ribbons and feathers, the silent trial as scroll seals and safe glowing cradles, the last day as a neutral flowered courtyard rescue without fire or execution, and justice as offscreen restoration symbolism. |
| `grimm/sleeping_beauty` includes a curse, attempted thorn-hedge danger, century-long sleep, an awakening kiss in the source, and slapstick kitchen details. | Preserved the source text while drawing the curse as a purple sleep ribbon, the hedge as flowered legend symbolism with no bodies, the awakening as respectful distance and golden light, and the castle waking as harmless comedy; regenerated scene 7 once to remove letter-like sleep symbols. |
| `grimm/fundevogel_bird-foundling` includes child abduction-by-bird setup, a boiling threat, repeated chase scenes, destructive instructions, and a drowning/witch defeat in the source. | Preserved the source text while drawing the child safe in the tree, keeping the boiling threat symbolic with pails and steam, staging chases as playful magical transformations, rejecting punctuation-symbol drift in scene 5 and child-visibility drift in scene 7, and turning the pond ending into a harmless comic splash. |
| `grimm/king_thrusbeard` includes coercive marriage framing, poverty, humiliating public spill, injury from spinning, pottery destruction, and disguise manipulation in the source; the English source also has one more final paragraph than the delegated audit expected. | Preserved the source text while staging consequences as softened fairy-tale comedy, showing poverty as cozy hardship, hand pain only as tiny bandages, pottery as harmless slapstick, public reveal without mob cruelty, and corrected the English paragraph mapping after browser verification found the missing final paragraph. |
| `grimm/snow-white` bilingual audit found material source mismatch: English includes huntsman proof/eating-heart and red-hot-shoes death punishment, while Chinese omits or rewrites these violent beats and adds a softened closing. | Recorded the story as skipped rather than generating a misleading bilingual picture book; it should be revisited only after source alignment or an approved retelling policy. |
| `grimm/the_knapsack_the_hat_and_the_horn` includes trick trades, magical soldiers, battles, forced marriage/coercion, repeated theft, exile, and final destructive horn violence in the source. | Preserved the source text while drawing soldiers as toy-like figures, battles as dust-puff slapstick, forced marriage as uneasy court consequence rather than romance, trickery without violence, and the final horn as distant toy-block fortification collapse with bodies and harm offscreen; regenerated scenes 12 and 14 to reduce detailed anime/painterly drift. |
| `grimm/rumpelstiltskin` bilingual audit found material ending mismatch: English ends with self-tearing death, while Chinese has him pull free, run away, and never return. | Recorded the story as skipped instead of forcing a misleading bilingual picture book; revisit only after source alignment or an approved retelling policy. |
| `grimm/roland` includes night murder danger, magical blood-answering drops, witch pursuit, thorn-hedge defeat, memory loss, and almost-wrong-wedding beats in the source. | Preserved the source text while illustrating danger with closed windows and shadows, red drops as harmless magic lights, chase transformations as lake/duck/flower sparkles, the witch defeat as slapstick dancing without wounds, and memory loss as gentle blue fog; regenerated scene 1 and scene 4 to correct style and transformation accuracy before connecting. |
| `grimm/the_dog_and_the_sparrow` includes dog death, horse deaths, revenge, house destruction, and final fatal punishment in the source; the first scene-4 candidate also had too much red wine that could read as blood. | Preserved the source text while drawing the dog death as a blanket/halo symbol, wine as tiny purple grape droplets, horses as distant icons fading into stars, granary and house damage as comic clutter, and the ending as offscreen puff cloud plus safe nest; rejected the red-liquid scene and regenerated a safer purple-leak scene before connecting assets. |
| Delegated audit agents for `grimm/the_golden_bird`, `grimm/the_two_brothers`, and the short-story cluster hit the usage limit before returning usable notes. | Continued locally instead of blocking, completed `grimm/the_golden_bird`, and set `grimm/the_two_brothers` as the next local audit target. |
| `grimm/frederick_and_catherine` bilingual audit found the Chinese source stops at the gold-recovery episode while English continues through two additional ending episodes. | Recorded the story as skipped instead of creating a misleading bilingual picture book. |
| `grimm/the_golden_bird` browser verification initially served a stale normal-reader page from an old `next start -p 3001` process. | Confirmed `.next` contained the new picture-book HTML, stopped the stale PID on port 3001, and reran production Playwright successfully. |
| `grimm/the_golden_bird` scene 6 first candidate had a brown-haired purple-dress princess inconsistent with later scenes. | Regenerated scene 6 with the blonde pink-dress princess before copying assets into the project. |
| `grimm/the_two_brothers` includes abandonment, dragon combat, offscreen death/revival, false-hero fraud, witch petrification, and jealousy violence in the source. | Preserved the source text while staging dangerous beats with non-watercolor chibi cel-style symbolism: starry battle magic, sleeping/offscreen betrayal, glowing life-root, stone-sparkle transformation, red-leaf jealousy motif, and final recognition by the lion clasp; completed 20 scenes and verified zh/en desktop/mobile reconstruction. |
| `grimm/the_two_brothers` verification risked reading stale production output from a previous listener on port 3001. | Checked port 3001 before Playwright verification, stopped stale PID 27660, then ran a fresh `npm run start -- -p 3001` through `with_server.py`. |
| New lightweight explorer agents for upcoming short Grimm stories returned usable read-only audits after earlier agents hit usage limits. | Closed old pending/limited agents, recorded plans for `grimm/the_little_peasant`, `grimm/the_queen_bee`, `grimm/the_three_feathers`, and `grimm/the_golden_goose`, and kept implementation local for the active long story to avoid write conflicts. |
| `grimm/the_little_peasant` includes cow slaughter/cowhide sale, an adult-secret cupboard setup, a death sentence, barrel river danger, and a mass-drowning ending in the source. | Preserved the source text while illustrating the risky beats as child-safe symbols: cowhide as a folded bundle, cupboard surprise as slapstick, barrel swap away from the river, and cloud-sheep reflections without showing drowning or bodies; completed 8 scenes and verified zh/en desktop/mobile reconstruction. |
| `grimm/the_little_peasant` verification again found a stale `next start -p 3001` listener. | Stopped PID 63112 before launching a fresh production server through `with_server.py`. |
| `grimm/the_queen_bee` includes animal-harm intentions, stone enchantment, and sleeping princess identification in the source. | Preserved the source text while drawing the brothers as harmlessly sheepish, animals as safe helpers, stone figures as gentle magic, and the princess scene respectfully with no kiss or suggestive pose; completed 6 scenes and verified zh/en desktop/mobile reconstruction. |
| `grimm/the_queen_bee` verification found another stale `next start -p 3001` listener. | Stopped PID 26504 before launching a fresh production server through `with_server.py`. |
| `grimm/the_three_feathers` includes mocking, transformation, an implied kiss, and a final hoop test where the source mentions injury. | Preserved the source text while drawing the youngest prince respectfully, transformation as golden sparkles, the maiden modestly, and the hoop test as soft-cushion slapstick with no injury; completed 6 scenes and verified zh/en desktop/mobile reconstruction. |
| `grimm/the_three_feathers` verification again had a stale `next start -p 3001` listener. | Stopped PID 28008 before launching the fresh production server through `with_server.py`. |
| `grimm/the_golden_goose` includes axe injuries, magical sticking, public ridicule, impossible consumption tasks, and royal marriage conditions in the source. | Preserved the source text while drawing injuries as comic bandages, the stuck parade as harmless golden sparkles, helpers as friendly chibi giants, and the ending as respectful celebration; completed 7 scenes and verified zh/en desktop/mobile reconstruction. |
| `grimm/the_golden_goose` scene 6 first usable candidate returned as an obvious split-panel composition, and scene 7 candidates duplicated the princess. | Rejected the split-panel scene 6 and duplicate-princess scene 7 candidates; connected only the regenerated unified-helper scene and the final one-princess ship scene. |
| `grimm/the_golden_goose` verification again had a stale `next start -p 3001` listener. | Stopped PID 32212 before launching the fresh production server through `with_server.py`. |
| `grimm/all-kinds-of-fur_allerleirauh` has a sensitive opening premise involving an inappropriate royal marriage demand, plus disguise, servitude, grabbing language, and forced-reveal beats in the source. | Preserved the source text while illustrating the premise only as a cracked-crown/wrong-demand warning, keeping father and daughter far apart, staging escape and disguise as self-protection, and drawing the final reveal without grabbing, kissing, or coercive poses; completed 10 scenes and verified zh/en desktop/mobile reconstruction. |
| `grimm/all-kinds-of-fur_allerleirauh` generated candidates drifted into ornate semi-realistic storybook style and a few scene-specific mismatches. | Rejected the first scene 1 for non-chibi drift, regenerated scene 5 to remove an exposed crown on the disguised princess, regenerated scene 6 to remove split-panel montage, and regenerated scene 9 to remove kneeling/handholding romantic framing before connecting assets. |
| `grimm/all-kinds-of-fur_allerleirauh` verification again had a stale `next start -p 3001` listener. | Stopped PID 84044 before launching the fresh production server through `with_server.py`. |
| `grimm/the_rabbits_bride` includes an unwanted animal-bride setup, a lonely girl at a rabbit wedding, and a source ending that differs slightly between English and Chinese. | Preserved both source texts while staging the story as safe cabbage-garden folklore: the girl refuses twice, the rabbit hutch remains open, the rainbow gathering is playful rather than romantic, the straw figure takes the slapstick hit, and the girl is visibly safe on the path home. |
| `grimm/the_rabbits_bride` verification again had a stale `next start -p 3001` listener. | Stopped PID 70696 before launching the fresh production server through `with_server.py`. |
| `grimm/the_twelve_huntsmen` includes mourning, a broken promise, gender-test stereotypes, fainting, and a second betrothal in the source. | Preserved the bilingual source text while staging the tests as harmless palace puzzle games, keeping the reunion respectful, and sending the other princess home without ridicule or coercive romance imagery. |
| `grimm/the_twelve_huntsmen` scene 4 first candidate made the disguised maiden-huntsmen look like mustached boys. | Rejected the candidate and regenerated scene 4 with maiden-faced huntsmen, no beards or mustaches, before copying assets into the project. |
| `grimm/the_twelve_huntsmen` verification again had a stale `next start -p 3001` listener. | Stopped PID 30964 before launching the fresh production server through `with_server.py`. |
| `grimm/jorinda_and_joringel` includes witch captivity, bird transformation, fear, and source mismatch on cage counts and the Chinese added freeing/marriage ending. | Preserved both sources with language-specific ranges, staged the witch as comical, kept cages clean and airy, and used magical flower sparkles for all transformations and releases. |
| `grimm/jorinda_and_joringel` generated candidates drifted toward taller, more detailed anime figures or added winged princess-like copies. | Rejected the first scene 1 candidate for proportion/style drift and the first scene 6 candidate for winged-princess duplication, then connected only the regenerated non-watercolor chibi-safe versions. |
| `grimm/jorinda_and_joringel` verification again had a stale `next start -p 3001` listener. | Stopped PID 19124 before launching the fresh production server through `with_server.py`. |
| `grimm/the_three_children_of_fortune` includes father death, drowned kittens, mouse killing, cannon/scythe/fire imagery, and palace destruction in the source. | Preserved the source text while staging the father scene as a warm farewell, the scythe as a safe farm tool, mice as safely chased away, and fire as paper-flame slapstick with no injured people or animals. |
| `grimm/the_three_children_of_fortune` generated candidates had an oversized scythe and over-specific islander styling. | Rejected the first scene 1 and scene 2 candidates, regenerated them with a small wrapped farm tool and generic fully clothed fairy-tale island villagers, then connected only the safer set. |
| `grimm/the_three_children_of_fortune` verification again had a stale `next start -p 3001` listener. | Stopped PID 24808 before launching the fresh production server through `with_server.py`. |
| `grimm/six_soldiers_of_fortune` includes war discharge, rifle and skull details, beheading stakes, forced-marriage terms, a hot iron-room trap, cavalry threats, and injuries in the source. | Preserved the source text while staging war only as discharge, replacing weapon focus with a spyglass, drawing the race as a water contest, using frost magic for the trap, and turning cavalry pursuit into parachute slapstick with no injuries. |
| `grimm/six_soldiers_of_fortune` English paragraph 5 combines the race and iron-room trap in one long block. | Used sentence-level English ranges so Scene 3 covers the race and Scene 4 covers the trap, while Chinese uses its clearer paragraph split. |
| `grimm/six_soldiers_of_fortune` verification again had a stale `next start -p 3001` listener. | Stopped PID 416 before launching the fresh production server through `with_server.py`. |
| `grimm/the_wolf_and_the_man` includes hunter gunfire, blade cuts, bleeding, and wolf pain in the source. | Preserved the source text while drawing the conflict as shield/dust/star slapstick and clean bandages, with no gunfire flash, blades, blood, or open wounds. |
| `grimm/the_wolf_and_the_man` verification again had a stale `next start -p 3001` listener. | Stopped PID 39704 before launching the fresh production server through `with_server.py`. |
| `grimm/the_wolf_and_the_fox` includes lamb theft/eating, repeated beatings, salted meat, and the wolf being killed in the source. | Preserved the source text while drawing lambs safe behind fences, chases with soft brooms and rolling pins, cartoon provisions instead of gore, and the final consequence as a stuck-in-hole scene with no death shown. |
| `grimm/the_wolf_and_the_fox` verification again had a stale `next start -p 3001` listener. | Stopped PID 12916 before launching the fresh production server through `with_server.py`. |
| `grimm/gossip_wolf_and_the_fox` includes sheepfold theft, caustic washing liquid/burn wording, fake broken limbs, and a trick ending in the source. | Preserved the source text while drawing the sheep safe, rendering the washing liquid as fluffy soap bubbles, making the fox's wounds obvious pretend props, and keeping the ending mischievous rather than cruel. |
| `grimm/gossip_wolf_and_the_fox` scene 4 first candidate duplicated the fox as both rider and jumper. | Rejected the duplicate-fox candidate and regenerated a single-fox trick reveal before connecting the final asset. |
| `grimm/gossip_wolf_and_the_fox` verification again had a stale `next start -p 3001` listener. | Stopped PID 43496 before launching the fresh production server through `with_server.py`. |
| `grimm/the_fox_and_the_cat` includes insulting dialogue and a final dog-capture/death beat in the source. | Preserved the source text while illustrating the insult as cartoon arrogance, showing the cat safe in a tree, and replacing the fox's fatal end with a non-graphic cornered/tangled trick-sack scene. |
| `grimm/the_fox_and_the_cat` verification again had a stale `next start -p 3001` listener. | Stopped PID 78968 before launching the fresh production server through `with_server.py`. |
| `grimm/the_pink` includes infertility/prayer, kidnapping, false accusation, tower imprisonment, attempted child murder, proof tokens, animal transformation, coals/dungeon/death/punishment, and marriage in the source. | Preserved both source texts while staging high-sensitivity beats as magical-symbolic, non-graphic imagery: red ribbon/rose proof, safe doves and tower reunion, covered red leaves, poodle transformation, living golden deer silhouettes, vegetarian feast, offscreen justice, and a respectful celebration. |
| `grimm/the_pink` generated candidates included blood-like red apron/proof imagery, a blonde queen continuity drift, a meat dish in the magical feast, and a duplicate-queen/memorial ending. | Rejected those candidates and connected only regenerated scenes matching the approved non-watercolor chibi cel style and safe story framing. |
| `grimm/the_pink` verification again had a stale `next start -p 3001` listener. | Stopped PID 19960 before launching the fresh production server through `with_server.py`. |
| `grimm/clever_grethel` includes wine/drinking, slaughter/preparation wording, roast chickens, a carving knife, and an ear-cutting misunderstanding in the source. | Preserved the source text while rendering the story as a warm kitchen farce: roast chickens as cooked food props, alcohol deemphasized as a small background jug, knives as low dinner utensils or left safely by the doorstep, and the ear danger as a harmless guest-covering-his-ears misunderstanding. |
| `grimm/clever_grethel` generated candidates included three chickens, threatening knife staging, a full chicken after both should be gone, an animal-like guest, a snow-scene continuity drift, and a final chase with a too-prominent knife plus guest glasses. | Rejected those candidates and connected only the final six non-watercolor chibi cel-style scenes matching the story beats and safety constraints. |
| `grimm/clever_grethel` verification again had a stale `next start -p 3001` listener. | Stopped PID 24056 before launching the fresh production server through `with_server.py`. |
| Explorer audits for upcoming stories completed in parallel after `grimm/clever_grethel`. | Recorded next usable plans for `grimm/the_old_man_and_his_grandson`, `grimm/the_water-nix`, `grimm/the_death_of_the_little_hen`, `grimm/brother_lustig`, `grimm/gambling_hansel`, and `grimm/hans_in_luck`; implementation remains local per active story to avoid write conflicts. |
| `grimm/the_old_man_and_his_grandson` includes elder frailty, family neglect, scolding, broken pottery, and remorse in the source. | Preserved the source text while drawing the grandfather with dignity, avoiding mockery or gross detail, using safe rounded pottery pieces, and making the ending a warm restored family meal. |
| Writing `grimm/clever_grethel` metadata through a PowerShell pipeline initially converted Chinese alt/caption strings into question marks. | Rewrote the affected `clever_grethel` metadata with UTF-8 pipe settings, verified zero question marks in that chunk, and reran lint/build plus production smoke for both `clever_grethel` and `the_old_man_and_his_grandson`. |
| `grimm/the_old_man_and_his_grandson` verification again had a stale `next start -p 3001` listener. | Stopped PID 85444 before launching the fresh production server through `with_server.py`. |
| `grimm/the_water-nix` includes falling into a well, abduction, forced chores, hunger, an axe, chase, bristles/comb teeth, a glass hill, and return to the well in the source. | Preserved both source texts while staging the well as a harmless blue magic swirl, the chores as comic impossible tasks, the axe as blunt and toy-like, and all obstacle hills as non-injuring magical barriers. |
| `grimm/the_water-nix` scene 4 first candidate made the brush hill too sharp and slightly watercolor-like. | Rejected it and regenerated a stricter flat cel-style version with soft rounded brush bristles and thick rounded comb teeth. |
| `grimm/the_water-nix` verification again had a stale `next start -p 3001` listener. | Stopped PID 81332 before launching the fresh production server through `with_server.py`. |
| `grimm/the_death_of_the_little_hen` includes choking, death, funeral, burial, drowning, grief-death, and a harsh universal-death ending in the source. | Preserved both source texts while illustrating the story as a gentle symbolic fable: worry swirls instead of choking close-ups, flower blankets and covered carriage instead of bodies, dry safe stream crossings, and a peaceful flower mound ending. |
| `grimm/the_death_of_the_little_hen` generated candidates included a stream-crossing scene with a mouse in the water and a finale with too much detailed painterly texture. | Rejected those candidates, regenerated the stream with all animals dry and regenerated the finale as a simpler flat cel-shaded remembrance scene. |
| `grimm/the_death_of_the_little_hen` verification again had a stale `next start -p 3001` listener. | Stopped PID 18520 before launching the fresh production server through `with_server.py`. |
| `grimm/brother_lustig` includes war discharge, poverty, lamb slaughter/heart deception, rising water, resurrection body-horror, greed, false accusation and beating, haunted castle devils, hammering devils, hell, heaven, and afterlife gatekeeping in the source. | Preserved the source text while staging the visual layer as child-safe symbols: peaceful discharge, live lamb/golden healing, heart-shaped food token, safe water test, curtain-and-puzzle miracles, comic geese misunderstanding, tiny gremlins, no horror hellscape, and a bright gate knapsack trick. |
| `grimm/brother_lustig` has very long English paragraphs that combine multiple beats, especially the second miracle, knapsack grant, castle, smithy, and afterlife ending. | Used sentence-level English ranges and more granular Chinese paragraph ranges to keep zh/en full-text reconstruction complete while matching the 11-scene visual plan. |
| `grimm/brother_lustig` verification again had a stale `next start -p 3001` listener. | Stopped PID 48476 before launching the fresh production server through `with_server.py`. |
| Explorer audit for the next batch completed in parallel after `grimm/brother_lustig` began. | Recorded usable plans for `grimm/hans_married`, `grimm/the_gold-children`, `grimm/the_fox_and_the_geese`, and `grimm/the_poor_man_and_the_rich_man`; implementation remains local per active story to avoid write conflicts. |
| `grimm/gambling_hansel` includes gambling addiction, lost property, Death, afterlife rejection, hell/devils, and a harsh fragmented-soul ending in the source. | Preserved the source text while drawing gambling as a cautionary mess rather than a glamorous casino, rendering Death as a hooded shadow, using bright gate symbols for the afterlife, cute gremlin-like devils, and paper-star fragments for the ending. |
| `grimm/gambling_hansel` generated candidates included glamorized luxury winnings with a skull Death, painterly clouds, and a dense coin-heavy hell gambling scene. | Rejected those candidates and connected only the stricter non-watercolor chibi cel-style replacements with modest warning props, flat clouds, no skull horror, and no treasure glamour. |
| `grimm/gambling_hansel` verification again had a stale `next start -p 3001` listener. | Stopped PID 49820 before launching the fresh production server through `with_server.py`. |
| `grimm/hans_in_luck` includes heavy property loss, a horse fall, cow kick, butcher/slaughter talk, stolen-pig fear, goose roasting talk, and stones falling into water in the source. | Preserved the source text while staging all risky beats as harmless chibi comedy: grassy ditch fall, dazed but uninjured cow-kick moment, living pig/goose, butcher tools offscreen, dream icons instead of dead animals, and safe pond ripples for the stones. |
| `grimm/hans_in_luck` scene 9 generation first gave Hans adult facial hair, then a too-polished detailed anime drift. | Rejected both candidates and connected the stricter third version with no facial hair on Hans, simpler flat background, bold outlines, and non-watercolor cel shading. |
| `grimm/hans_in_luck` English text ranges initially used blank-line paragraph indexes instead of the app's newline-based paragraph indexes, then scene 3 and 4 were briefly swapped during repair. | Recomputed ranges with the front-end paragraph/sentence splitter, corrected the scene 3/4 order, and reran lint, data check, build, and production smoke until zh/en desktop/mobile reconstruction passed. |
| `grimm/hans_in_luck` verification encountered stale `next start -p 3001` listeners during retries. | Stopped stale PIDs 87016, 88384, and 12624 before fresh `with_server.py` verification runs. |
| `grimm/hans_married` includes a marriage-bargain premise, a wordplay deception around patches/fields, and an absurd wedding-guest riddle in the source. | Preserved the source text while staging the marriage setup respectfully, keeping the adult bride neutral and polite, making the patch/field wordplay visual, and drawing the riddle as harmless symbolic props. |
| `grimm/hans_married` scene 4 first candidate included sharp thorn and glass-shard imagery. | Rejected it and regenerated a safer non-watercolor chibi cel-style version with rounded bushes, melting snow, cobweb loops, and glass shoes with harmless crack lines only. |
| `grimm/hans_married` verification again had a stale `next start -p 3001` listener. | Stopped PID 88276 before launching the fresh production server through `with_server.py`. |
| Sidecar explorer agents for upcoming Grimm audits hit the usage limit while `grimm/the_gold-children` was underway. | Closed the errored agents and continued local implementation/audit without blocking the main picture-book loop. |
| `grimm/the_gold-children` includes repeated secret-loss cycles, fish cutting instructions, golden births, inn mockery, robber threats, forced danger, marriage/father anger, hunting, dog killing threats, witch petrification, and rescue in the source. | Preserved the source text while staging all sensitive beats symbolically: fish blessing tokens instead of cutting, harmless bear-skin cloak costumes, distant comic robber silhouettes, no weapons foreground, a cute dog, a grumpy but non-horror witch, smooth stone statue magic, and a blooming lily safety signal. |
| `grimm/the_gold-children` scene 6 first candidate drifted too detailed and dense for the target flat chibi cel style. | Rejected that candidate and regenerated a simpler non-watercolor version with flatter forest shapes, cleaner silhouettes, and the stone/lily warning shown as gentle magic. |
| `grimm/the_gold-children` verification again had a stale `next start -p 3001` listener. | Stopped PID 51136 before launching the fresh production server through `with_server.py`. |
| `grimm/the_fox_and_the_geese` includes a fox threatening to eat the geese and repeated death language in the source. | Preserved the source text while rendering the threat as playful suspense: all geese stay alive and active, the fox only waits, and the open ending becomes an endless comic prayer gag. |
| `grimm/the_fox_and_the_geese` verification again had a stale `next start -p 3001` listener. | Stopped PID 19936 before launching the fresh production server through `with_server.py`. |
| `grimm/the_poor_man_and_the_rich_man` includes class contrast, traveler rejection, divine-wish framing, horse death/collapse, anger, the wife stuck on a saddle, and final humiliation in the source. | Preserved the source text while drawing the traveler as a respectful gray-cloaked figure, showing class contrast through houses rather than caricature, changing the horse collapse into a magical sleep symbol, and making the saddle scenes safe slapstick without humiliation or injury. |
| `grimm/the_poor_man_and_the_rich_man` scene 4 first candidate changed the traveler into a golden-robed/blond holy figure. | Rejected it and regenerated the same plain gray-cloaked traveler with only a small warm glow. |
| `grimm/the_poor_man_and_the_rich_man` scene 6 first candidate made the horse look too dead, and scene 8 first candidate incorrectly reintroduced a horse and kept the wife mounted/floating. | Rejected both; regenerated scene 6 with a clearly sleeping horse on a magic cushion and scene 8 with no horse, a freestanding saddle on a cushion, and the wife safely stepping off. |
| `grimm/the_poor_man_and_the_rich_man` verification again had a stale `next start -p 3001` listener. | Stopped PID 85472 before launching the fresh production server through `with_server.py`. |
| `grimm/the_singing_springing_lark` bilingual audit found a major opening-object mismatch: EN asks for a singing/soaring lark while ZH asks for a winter rose, though the later lion/prince/dove quest arc aligns. | Use language-specific text ranges and captions, and draw the opening gift as an enchanted castle-garden/tree scene that can contain both a small lark and a rose without changing either source text. |
| `grimm/the_singing_springing_lark` opening object differs by language: English asks for a lark while Chinese asks for a winter rose. | Preserved both source texts with language-specific ranges and captions, and selected early visuals containing both gift symbols without forcing either language to change. |
| `grimm/the_singing_springing_lark` first image copy pass selected several rejected or shifted candidates. | Rebuilt a 24-candidate contact sheet, rejected ornate/dense or style-drifted images, and recopied only the final 12 non-watercolor chibi cel-style scenes into the project. |
| `grimm/the_singing_springing_lark` metadata insertion through a PowerShell pipeline initially converted new Chinese alt/caption strings into question marks. | Patched the affected Chinese strings directly, verified zero question marks/replacement characters in the new chunk, and reran lint/data/build/smoke successfully. |
| `grimm/the_singing_springing_lark` verification again had a stale `next start -p 3001` listener. | Stopped PID 59100 before launching the fresh production server through `with_server.py`. |
| `grimm/the_goose_girl` audit found high-sensitivity Falada death/head and final cask-punishment imagery, plus an English-only iron-oven confession. | Plan to preserve the source text but draw Falada as a glowing memory sign with no gore, keep punishment offscreen/symbolic, and use language-specific ranges/captions for the confession mismatch. |

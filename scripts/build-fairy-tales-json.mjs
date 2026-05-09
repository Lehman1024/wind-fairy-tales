import { access, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const contentDir = path.join(rootDir, "content");
const indexPath = path.join(contentDir, "stories.index.json");
const outputPath = path.join(contentDir, "fairy-tales.json");

const classicSlugs = new Set([
  "cinderella",
  "hansel_and_gretel",
  "little_red_riding_hood",
  "little_red_cap",
  "rapunzel",
  "rumpelstiltskin",
  "sleeping_beauty_little_briar_rose",
  "snow-white",
  "snowwhite",
  "the_bremen_town_musicians",
  "the_emperors_new_clothes",
  "the_frog_king_or_iron_henry",
  "the_little_match_girl",
  "the_little_mermaid",
  "the_nightingale",
  "the_princess_on_the_pea",
  "the_snow_queen",
  "the_story_of_ali_baba_and_the_forty_thieves",
  "the_story_of_sinbad_the_voyager",
  "the_steadfast_tin_soldier",
  "the_tinder_box",
  "the_ugly_duckling",
  "thumbelina",
  "aladdin_and_the_wonderful_lamp"
]);

function parseFrontmatter(markdown) {
  markdown = markdown.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  if (!markdown.startsWith("---\n")) {
    return { data: {}, body: markdown.trim() };
  }

  const end = markdown.indexOf("\n---", 4);
  if (end === -1) {
    return { data: {}, body: markdown.trim() };
  }

  const data = {};
  const raw = markdown.slice(4, end).trim();
  const body = markdown.slice(end + 4).trim();

  for (const line of raw.split("\n")) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) {
      continue;
    }

    const rawValue = match[2].trim();
    try {
      data[match[1]] = JSON.parse(rawValue);
    } catch {
      data[match[1]] = rawValue.replace(/^"|"$/g, "");
    }
  }

  return { data, body };
}

function splitParagraphs(text) {
  return text
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function zhCharCount(paragraphs) {
  return paragraphs.join("").replace(/\s/g, "").length;
}

function includesAny(text, words) {
  return words.some((word) => text.includes(word));
}

function getIntentTags(story, englishText, zhParagraphs) {
  const tags = new Set();
  const titleText = `${story.slug} ${story.title.en} ${story.title.zh ?? ""}`.toLowerCase();
  const words = wordCount(englishText);
  const chars = zhCharCount(zhParagraphs);

  if (words <= 900 || chars <= 1400) {
    tags.add("short");
  }

  if (classicSlugs.has(story.slug)) {
    tags.add("classic");
  }

  if (includesAny(titleText, ["night", "sleep", "moon", "star", "evening", "dream", "bed"])) {
    tags.add("bedtime");
  }

  if (words <= 1800 && includesAny(titleText, ["little", "happy", "flower", "mother", "angel", "good", "children"])) {
    tags.add("gentle");
  }

  if (
    includesAny(titleText, [
      "adventure",
      "journey",
      "traveller",
      "soldier",
      "giant",
      "hunter",
      "mountain",
      "sea",
      "forest",
      "magic",
      "dragon"
    ])
  ) {
    tags.add("adventure");
  }

  if (
    includesAny(titleText, [
      "princess",
      "prince",
      "queen",
      "king",
      "cinderella",
      "snow-white",
      "snowwhite",
      "rapunzel",
      "briar_rose"
    ])
  ) {
    tags.add("princess");
  }

  if (story.slug.includes("little") && words <= 1700) {
    tags.add("bedtime");
  }

  return Array.from(tags);
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readContentFile(relativePath) {
  const filePath = path.join(rootDir, relativePath);
  const raw = await readFile(filePath, "utf8");
  const parsed = parseFrontmatter(raw);

  return {
    data: parsed.data,
    body: splitParagraphs(parsed.body)
  };
}

async function main() {
  const index = JSON.parse(await readFile(indexPath, "utf8"));

  const stories = await Promise.all(
    index.stories.map(async (story) => {
      const english = await readContentFile(story.paths.en);
      const translationPath = path.join(rootDir, story.paths.zh);

      if (!(await fileExists(translationPath))) {
        return {
          ...story,
          title: {
            en: english.data.title || story.title.en,
            zh: null
          },
          translationStatus: "missing",
          stats: {
            wordCount: wordCount(english.body.join("\n\n")),
            zhCharCount: 0,
            paragraphCount: english.body.length
          },
          tags: getIntentTags(story, english.body.join("\n\n"), []),
          sourceUrls: story.sourceUrls ?? {
            en: english.data.sourceUrl ?? null,
            zh: null
          },
          sourceNames: story.sourceNames ?? {
            en: english.data.sourceName ?? null,
            zh: null
          }
        };
      }

      const translation = await readContentFile(story.paths.zh);
      const englishText = english.body.join("\n\n");
      const title = {
        en: english.data.title || story.title.en,
        zh: translation.data.title || story.title.zh || null
      };
      const titleAwareStory = {
        ...story,
        title
      };

      return {
        id: story.id,
        slug: story.slug,
        source: story.source,
        sourceLabel: story.sourceLabel,
        title,
        translationStatus: translation.data.status === "complete" ? "complete" : "missing",
        stats: {
          wordCount: wordCount(englishText),
          zhCharCount: zhCharCount(translation.body),
          paragraphCount: english.body.length
        },
        tags: getIntentTags(titleAwareStory, englishText, translation.body),
        availableModes: story.availableModes,
        plannedModes: story.plannedModes,
        paths: story.paths,
        sourceUrls: story.sourceUrls ?? {
          en: english.data.sourceUrl ?? null,
          zh: translation.data.sourceUrl ?? null
        },
        sourceNames: story.sourceNames ?? {
          en: english.data.sourceName ?? null,
          zh: translation.data.sourceName ?? null
        }
      };
    })
  );

  const data = {
    schemaVersion: 2,
    expectedCounts: index.expectedCounts,
    languages: ["zh", "en"],
    stories
  };

  await writeFile(outputPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`Built ${path.relative(rootDir, outputPath)} index with ${stories.length} bilingual story records.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

import { access, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const contentDir = path.join(rootDir, "content");
const sourceDir = path.join(contentDir, "source");
const indexPath = path.join(contentDir, "stories.index.json");
const bundledIndexPath = path.join(contentDir, "fairy-tales.json");
const concurrency = 8;

const andersenEnglishListUrl = "https://andersen.sdu.dk/vaerk/hersholt/index_e.html";
const andersenSourceName = "H.C. Andersen Center / SDU";
const andersenChineseListUrl = "https://www.yigushi.com/baby/antusheng/";
const andersenChineseSourceName = "来源于网络";
const andersenExcludedSlugs = new Set(["danish_popular_legends", "the_pigs"]);
const andersenChineseTitleAliases = {
  anne_lisbeth: ["安妮.莉丝贝特"],
  chicken_grethes_family: ["家禽格丽德的一家", "看鸡人格瑞得的一家"],
  childrens_prattle: ["孩子话"],
  croak: ["谎报夏", "安徒生童话《谎报夏》"],
  godfathers_picture_book: ["教父的画册"],
  in_the_duck_yard: ["在鸭场里"],
  she_was_good_for_nothing: ["洗衣工"],
  the_bishop_of_börglum_and_his_men: ["伯尔厄隆的主教和他的亲眷", "安徒生童话《伯尔厄隆的主教和他的亲眷》"],
  the_bond_of_friendship: ["真挚的友情"],
  the_candles: ["蜡烛"],
  the_cripple: ["跛脚的孩子"],
  the_farmyard_cock_and_the_weathercock: ["家养公鸡和风信公鸡"],
  the_girl_who_trod_on_the_loaf: ["踩面包的姑娘", "面包女孩"],
  the_great_sea_serpent: ["大海蟒"],
  the_metal_pig: ["猪铜像"],
  the_old_church_bell: ["教堂古钟"],
  the_old_oak_trees_last_dream: ["老橡树的最后一梦", "老橡树的最后一梦(圣诞童话)"],
  the_racers: ["赛跑", "跑得飞快的东西"],
  the_shadow: ["身影"],
  the_silver_shilling: ["银毫子", "安徒生童话《银毫子》"],
  the_storm_shifts_the_signboards: ["狂风吹跑了招牌", "安徒生童话《狂风吹跑了招牌》"],
  the_swans_nest: ["天鹅的窠"],
  the_wicked_prince: ["恶毒的王子", "狠毒的王子"],
  twelve_by_the_mail: ["搭邮车来的十二位"]
};

const grimmEnglishListUrl = "https://www.grimmstories.com/en/grimm_fairy-tales/list";
const grimmChineseListUrl = "https://www.grimmstories.com/zh/grimm_tonghua/list";
const grimmEnglishPrefix = "https://www.grimmstories.com/en/grimm_fairy-tales/";
const grimmChinesePrefix = "https://www.grimmstories.com/zh/grimm_tonghua/";
const grimmSourceName = "GrimmStories";

const arabianChineseListUrl = "https://www.yigushi.com/baby/yiqianlingyiye/";
const arabianChineseSourceName = "来源于网络";
const arabianSourceName = "Project Gutenberg";
const arabianBooks = {
  lang: "https://www.gutenberg.org/cache/epub/128/pg128-images.html",
  bestKnown: "https://www.gutenberg.org/cache/epub/20916/pg20916-images.html"
};
const arabianSelections = [
  {
    book: "lang",
    anchor: "chap02",
    slug: "the_story_of_the_merchant_and_the_genius",
    chineseTitles: ["商人与魔鬼"]
  },
  {
    book: "lang",
    anchor: "chap04",
    slug: "the_story_of_the_second_old_man_and_of_the_two_black_dogs",
    chineseTitles: ["阿卜杜拉和两条狗的故事"]
  },
  {
    book: "lang",
    anchor: "chap05",
    slug: "the_story_of_the_fisherman",
    chineseTitles: ["渔夫的故事", "渔翁、魔鬼和四色鱼"]
  },
  {
    book: "lang",
    anchor: "chap07",
    slug: "the_story_of_the_husband_and_the_parrot",
    chineseTitles: ["鹦鹉的命运"]
  },
  {
    book: "lang",
    anchor: "chap11",
    slug: "the_story_of_the_first_calender_son_of_a_king",
    chineseTitles: ["第一个僧人的故事", "瞎眼僧人的故事"]
  },
  {
    book: "lang",
    anchor: "chap12",
    slug: "the_story_of_the_second_calender_son_of_a_king",
    chineseTitles: ["第二个僧人的故事"]
  },
  {
    book: "lang",
    anchor: "chap13",
    slug: "the_story_of_the_envious_man_and_of_him_who_was_envied",
    chineseTitles: ["嫉妒者与被嫉妒者的故事"]
  },
  {
    book: "lang",
    anchor: "chap14",
    slug: "the_story_of_the_third_calender_son_of_a_king",
    chineseTitles: ["第三个僧人的故事"]
  },
  {
    book: "lang",
    anchor: "chap23",
    slug: "the_little_hunchback",
    chineseTitles: ["驼背的故事"]
  },
  {
    book: "lang",
    anchor: "chap26",
    slug: "the_adventures_of_prince_camaralzaman_and_the_princess_badoura",
    chineseTitles: ["宰曼和白杜尔"]
  },
  {
    book: "lang",
    anchor: "chap28",
    slug: "aladdin_and_the_wonderful_lamp",
    chineseTitles: ["阿拉丁和神灯的故事", "阿拉丁神灯的故事"]
  },
  {
    book: "lang",
    anchor: "chap33",
    slug: "the_enchanted_horse",
    chineseTitles: ["乌木马的故事", "乌木马"]
  },
  {
    book: "bestKnown",
    anchor: "THE_STORY_OF_GULNARE_OF_THE_SEA",
    slug: "the_story_of_gulnare_of_the_sea",
    chineseTitles: ["海姑娘和她儿子的故事"]
  },
  {
    book: "bestKnown",
    anchor: "THE_STORY_OF_ALI_BABA_AND_THE_FORTY_THIEVES",
    slug: "the_story_of_ali_baba_and_the_forty_thieves",
    chineseTitles: ["阿里巴巴和四十大盗", "阿里巴巴和四十大盗的故事"]
  },
  {
    book: "bestKnown",
    anchor: "THE_STORY_OF_SINBAD_THE_VOYAGER",
    slug: "the_story_of_sinbad_the_voyager",
    chineseTitles: ["航海家辛巴达的故事", "辛伯达航海记"]
  }
];

function titleFromSlug(slug) {
  return slug
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function isCuratedAndersenSlug(slug) {
  return !slug.endsWith("_evening") && !andersenExcludedSlugs.has(slug);
}

async function fetchWithRetry(url, responseType = "text") {
  let lastError;

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          "User-Agent": "wind-fairy-tales-data-fetcher"
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
      }

      return responseType === "json" ? response.json() : response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 4) {
        await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
      }
    }
  }

  throw lastError;
}

async function mapConcurrent(items, mapper) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await mapper(items[index], index);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => worker()));
  return results;
}

function decodeHtml(value) {
  const namedEntities = {
    amp: "&",
    apos: "'",
    gt: ">",
    hellip: "...",
    ldquo: "\"",
    lsquo: "'",
    lt: "<",
    mdash: "-",
    middot: "·",
    ndash: "-",
    nbsp: " ",
    oelig: "oe",
    OElig: "OE",
    oslash: "\u00f8",
    Oslash: "\u00d8",
    quot: "\"",
    rdquo: "\"",
    rsquo: "'",
    uuml: "\u00fc",
    Uuml: "\u00dc",
    aelig: "\u00e6",
    AElig: "\u00c6",
    auml: "\u00e4",
    Auml: "\u00c4",
    aring: "\u00e5",
    Aring: "\u00c5",
    eacute: "\u00e9",
    Eacute: "\u00c9",
    ouml: "\u00f6",
    Ouml: "\u00d6"
  };

  return value.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity.startsWith("#x")) {
      return String.fromCodePoint(Number.parseInt(entity.slice(2), 16));
    }

    if (entity.startsWith("#")) {
      return String.fromCodePoint(Number.parseInt(entity.slice(1), 10));
    }

    return namedEntities[entity] ?? match;
  });
}

function stripTags(html) {
  return decodeHtml(html.replace(/<[^>]+>/g, " "))
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .trim();
}

function escapeFrontmatter(value) {
  return JSON.stringify(value);
}

function toMarkdown({ title, language, sourceUrl, sourceName, paragraphs }) {
  return [
    "---",
    `title: ${escapeFrontmatter(title)}`,
    `language: ${escapeFrontmatter(language)}`,
    'status: "complete"',
    `sourceUrl: ${escapeFrontmatter(sourceUrl)}`,
    `sourceName: ${escapeFrontmatter(sourceName)}`,
    "---",
    "",
    paragraphs.join("\n\n"),
    ""
  ].join("\n");
}

function normalizeSourceUrl(url) {
  return url
    .replace(/^http:\/\/www\.andersen\.sdu\.dk/i, "https://andersen.sdu.dk")
    .replace(/^http:\/\/andersen\.sdu\.dk/i, "https://andersen.sdu.dk");
}

function normalizeKey(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");
}

function normalizeChineseTitle(value) {
  return value
    .replace(/^安徒生童话《|》$/g, "")
    .replace(/[《》“”"'（）()\[\]【】\s·.，,、：:；;!！?？—-]/g, "")
    .replace(/儿/g, "")
    .replace(/裏/g, "里")
    .replace(/玎/g, "汀")
    .toLowerCase();
}

function parseAndersenList(html) {
  const items = [...html.matchAll(/href="([^"]*\/vaerk\/hersholt\/([^"\/]+_e\.html))"[^>]*>([\s\S]*?)<\/a>/g)]
    .map(([, href, fileName, title]) => ({
      url: normalizeSourceUrl(href),
      fileName,
      title: stripTags(title).replace(/^"|"$/g, "")
    }))
    .filter((item) => item.fileName !== "om_e.html");

  const seen = new Set();
  const uniqueItems = [];

  for (const item of items) {
    if (seen.has(item.fileName)) {
      continue;
    }

    seen.add(item.fileName);
    uniqueItems.push(item);
  }

  return uniqueItems;
}

function parseAndersenStory(html, url) {
  const textStart = html.indexOf('<div class="tekst">');

  if (textStart === -1) {
    throw new Error(`Could not parse Andersen page: ${url}`);
  }

  const textOpenEnd = html.indexOf(">", textStart);
  const textEnd = html.indexOf("</div>", textOpenEnd);
  const textBlock = html.slice(textOpenEnd + 1, textEnd === -1 ? html.length : textEnd);
  const paragraphs = [...textBlock.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((match) => stripTags(match[1]))
    .filter(Boolean);

  if (!paragraphs.length) {
    throw new Error(`No story paragraphs found on Andersen page: ${url}`);
  }

  return { paragraphs };
}

function parseYigushiList(html, baseUrl) {
  return [...html.matchAll(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .map(([, href, title]) => ({
      url: href.startsWith("http") ? href : new URL(href, baseUrl).toString(),
      title: stripTags(title)
    }))
    .filter((item) => /^https:\/\/www\.yigushi\.com\/baby\/20\d{4}\/\d+\.html$/.test(item.url));
}

function parseYigushiStory(html, url) {
  const titleMatch = html.match(/<h1[^>]*id="title"[^>]*>([\s\S]*?)<\/h1>/);
  const articleStart = html.indexOf('id="article"');

  if (!titleMatch || articleStart === -1) {
    throw new Error(`Could not parse Yigushi page: ${url}`);
  }

  const articleOpenEnd = html.indexOf(">", articleStart);
  const articleEnd = html.indexOf("</div>", articleOpenEnd);
  const articleBlock = html.slice(articleOpenEnd + 1, articleEnd === -1 ? html.length : articleEnd);
  const normalizedBlock = articleBlock
    .replace(/<p[^>]*>\s*(?:&nbsp;|\s)*<\/p>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<p[^>]*>/gi, "");
  const paragraphs = stripTags(normalizedBlock)
    .split(/\n+/)
    .map((paragraph) => paragraph.replace(/^　+/, "").trim())
    .filter(Boolean)
    .filter((paragraph) => !/^这篇(童话|作品|故事)/.test(paragraph));

  if (!paragraphs.length) {
    throw new Error(`No story paragraphs found on Yigushi page: ${url}`);
  }

  return {
    title: stripTags(titleMatch[1]),
    paragraphs
  };
}

async function fetchYigushiLinks(baseUrl, pageCount) {
  const listUrls = [
    baseUrl,
    ...Array.from({ length: pageCount - 1 }, (_, index) => `${baseUrl}${index + 2}.html`)
  ];
  const pages = await mapConcurrent(listUrls, (url) => fetchWithRetry(url));
  const byTitle = new Map();

  for (const page of pages) {
    for (const item of parseYigushiList(page, baseUrl)) {
      const key = normalizeChineseTitle(item.title);
      if (!byTitle.has(key)) {
        byTitle.set(key, item);
      }
    }
  }

  return byTitle;
}

function fetchYigushiAndersenLinks() {
  return fetchYigushiLinks(andersenChineseListUrl, 11);
}

function findYigushiTitleMatch(candidates, yigushiByTitle) {
  for (const candidate of candidates) {
    const match = yigushiByTitle.get(normalizeChineseTitle(candidate));
    if (match) {
      return match;
    }
  }

  return null;
}

function findYigushiMatch(story, yigushiByTitle) {
  return findYigushiTitleMatch(
    [
      typeof story.title === "object" ? story.title.zh : null,
      ...(andersenChineseTitleAliases[story.slug] ?? [])
    ].filter(Boolean),
    yigushiByTitle
  );
}

function parseGrimmList(html, prefix) {
  return [...html.matchAll(/<h3[^>]*>\s*<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>\s*<\/h3>/g)]
    .map(([, href, title]) => ({
      url: href.startsWith("http") ? href : new URL(href, prefix).toString(),
      title: stripTags(title)
    }))
    .filter((item) => item.url.startsWith(prefix));
}

function parseGrimmStory(html, url, language) {
  const titleMatch = html.match(/<h2[^>]*class="[^"]*\btitle\b[^"]*"[^>]*>([\s\S]*?)<\/h2>/);
  const title = titleMatch ? stripTags(titleMatch[1]) : null;
  const textStart = html.indexOf('<div itemprop="text"');

  if (!title || textStart === -1) {
    throw new Error(`Could not parse GrimmStories page: ${url}`);
  }

  const textOpenEnd = html.indexOf(">", textStart);
  const textEnd = html.indexOf('<br><div class="end"', textOpenEnd);
  const textBlock = html.slice(textOpenEnd + 1, textEnd === -1 ? html.length : textEnd);
  const storyBlocks = [...textBlock.matchAll(/<div class="s">([\s\S]*?)<\/div>/g)].map((match) => match[1]);

  if (!storyBlocks.length) {
    throw new Error(`No story paragraphs found on GrimmStories page: ${url}`);
  }

  const paragraphs = storyBlocks.flatMap((block) => {
    const text = stripTags(block.replace(/<br\s*\/?>/gi, "\n"));
    if (language === "zh") {
      return text.split(/\n+/).map((item) => item.trim()).filter(Boolean);
    }
    return [text].filter(Boolean);
  });

  return { title, paragraphs };
}

function parseGutenbergContents(html, bookKey) {
  const links = [...html.matchAll(/href="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .map(([, anchor, title]) => ({
      anchor,
      title: stripTags(title),
      position: html.indexOf(`id="${anchor}"`)
    }))
    .filter((item) => item.position !== -1);

  if (bookKey === "lang") {
    return links.filter((item) => /^chap\d+$/i.test(item.anchor));
  }

  return links.filter((item) => item.anchor.startsWith("THE_")).slice(0, 10);
}

function parseGutenbergStory(html, bookKey, selection) {
  const contents = parseGutenbergContents(html, bookKey);
  const currentIndex = contents.findIndex((item) => item.anchor === selection.anchor);
  const current = contents[currentIndex];

  if (!current) {
    throw new Error(`Could not find Project Gutenberg anchor: ${selection.anchor}`);
  }

  const next = contents[currentIndex + 1];
  const boilerplateStart = html.indexOf("<section class=\"pg-boilerplate", current.position);
  const end = next?.position ?? (boilerplateStart === -1 ? html.length : boilerplateStart);
  const chunk = html.slice(current.position, end);
  const paragraphs = [...chunk.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((match) => stripTags(match[1]).replace(/\s*\n\s*/g, " "))
    .filter(Boolean)
    .filter((paragraph) => !/^\[Illustration/i.test(paragraph))
    .filter((paragraph) => !/^This ebook is for the use/i.test(paragraph));

  if (!paragraphs.length) {
    throw new Error(`No Project Gutenberg paragraphs found for ${selection.slug}`);
  }

  return {
    title: current.title,
    paragraphs,
    sourceUrl: `${arabianBooks[bookKey]}#${selection.anchor}`
  };
}

async function cleanDirectoryFiles(directory, extensions) {
  const resolvedDirectory = path.resolve(directory);
  const contentRoot = path.resolve(contentDir);

  if (!resolvedDirectory.startsWith(contentRoot + path.sep)) {
    throw new Error(`Refusing to clean outside content directory: ${directory}`);
  }

  await mkdir(resolvedDirectory, { recursive: true });
  const entries = await readdir(resolvedDirectory, { withFileTypes: true });

  await Promise.all(
    entries
      .filter((entry) => entry.isFile() && extensions.includes(path.extname(entry.name)))
      .map((entry) => rm(path.join(resolvedDirectory, entry.name), { force: true }))
  );
}

async function readExistingIndex() {
  for (const filePath of [bundledIndexPath, indexPath]) {
    try {
      await access(filePath);
      return JSON.parse(await readFile(filePath, "utf8"));
    } catch {
      continue;
    }
  }

  return { stories: [] };
}

async function fetchAndersenStories(existingIndex) {
  const [html, yigushiByTitle] = await Promise.all([
    fetchWithRetry(andersenEnglishListUrl),
    fetchYigushiAndersenLinks()
  ]);
  const links = parseAndersenList(html);

  if (links.length !== 201) {
    throw new Error(`Expected 201 Andersen stories from SDU, found ${links.length}.`);
  }

  const existingAndersen = (existingIndex.stories ?? []).filter((story) => story.source === "andersen");
  const existingByKey = new Map(existingAndersen.map((story) => [normalizeKey(story.slug), story]));

  await cleanDirectoryFiles(path.join(contentDir, "source", "andersen"), [".txt", ".md"]);
  await cleanDirectoryFiles(path.join(contentDir, "translations", "zh", "andersen"), [".md"]);

  const matchedLinks = links.map((item) => {
    const existing = existingByKey.get(normalizeKey(item.title));
    const slug = existing?.slug ?? item.title.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");

    return { ...item, slug };
  });
  const curatedLinks = matchedLinks
    .filter((item) => isCuratedAndersenSlug(item.slug))
    .map((item) => ({
      ...item,
      chinese: findYigushiMatch(existingByKey.get(normalizeKey(item.title)) ?? item, yigushiByTitle)
    }))
    .filter((item) => item.chinese);

  const stories = await mapConcurrent(curatedLinks, async (item) => {
    const [englishPage, chinesePage] = await Promise.all([
      fetchWithRetry(item.url),
      fetchWithRetry(item.chinese.url)
    ]);
    const story = parseAndersenStory(englishPage, item.url);
    const chineseStory = parseYigushiStory(chinesePage, item.chinese.url);
    const englishRelativePath = `content/source/andersen/${item.slug}.md`;
    const chineseRelativePath = `content/translations/zh/andersen/${item.slug}.md`;

    await Promise.all([
      mkdir(path.dirname(path.join(rootDir, englishRelativePath)), { recursive: true }),
      mkdir(path.dirname(path.join(rootDir, chineseRelativePath)), { recursive: true })
    ]);
    await Promise.all([
      writeFile(
        path.join(rootDir, englishRelativePath),
        toMarkdown({
          title: item.title,
          language: "en",
          sourceUrl: item.url,
          sourceName: andersenSourceName,
          paragraphs: story.paragraphs
        }),
        "utf8"
      ),
      writeFile(
        path.join(rootDir, chineseRelativePath),
        toMarkdown({
          title: chineseStory.title,
          language: "zh",
          sourceUrl: null,
          sourceName: andersenChineseSourceName,
          paragraphs: chineseStory.paragraphs
        }),
        "utf8"
      )
    ]);

    return {
      id: `andersen/${item.slug}`,
      slug: item.slug,
      source: "andersen",
      sourceLabel: "Andersen",
      title: {
        en: item.title,
        zh: chineseStory.title
      },
      paths: {
        en: englishRelativePath,
        zh: chineseRelativePath
      },
      sourceUrls: {
        en: item.url,
        zh: null
      },
      sourceNames: {
        en: andersenSourceName,
        zh: andersenChineseSourceName
      },
      availableModes: ["text"],
      plannedModes: ["illustrated", "comic"]
    };
  });

  stories.sort((a, b) => a.title.en.localeCompare(b.title.en));
  return stories;
}

async function fetchGrimmStories(existingIndex) {
  const [englishListHtml, chineseListHtml] = await Promise.all([
    fetchWithRetry(grimmEnglishListUrl),
    fetchWithRetry(grimmChineseListUrl)
  ]);
  const englishLinks = parseGrimmList(englishListHtml, grimmEnglishPrefix);
  const chineseLinks = parseGrimmList(chineseListHtml, grimmChinesePrefix);
  const pairCount = Math.min(englishLinks.length, chineseLinks.length);
  const pairs = englishLinks.slice(0, pairCount).map((english, index) => ({
    english,
    chinese: chineseLinks[index]
  }));

  await cleanDirectoryFiles(path.join(contentDir, "source", "grimm"), [".txt", ".md"]);
  await cleanDirectoryFiles(path.join(contentDir, "translations", "zh", "grimm"), [".md"]);

  const fetchedStories = await mapConcurrent(pairs, async ({ english, chinese }, index) => {
    const slug = english.url.split("/").pop();

    if (!slug) {
      throw new Error(`Could not derive slug from GrimmStories URL: ${english.url}`);
    }

    const [englishPage, chinesePage] = await Promise.all([
      fetchWithRetry(english.url),
      fetchWithRetry(chinese.url)
    ]);
    let englishStory;
    let chineseStory;

    try {
      englishStory = parseGrimmStory(englishPage, english.url, "en");
      chineseStory = parseGrimmStory(chinesePage, chinese.url, "zh");
    } catch (error) {
      console.warn(`Skipping GrimmStories pair ${index + 1}: ${english.title} / ${chinese.title} (${error.message})`);
      return null;
    }
    const englishRelativePath = `content/source/grimm/${slug}.md`;
    const chineseRelativePath = `content/translations/zh/grimm/${slug}.md`;

    await Promise.all([
      writeFile(
        path.join(rootDir, englishRelativePath),
        toMarkdown({
          title: englishStory.title,
          language: "en",
          sourceUrl: english.url,
          sourceName: grimmSourceName,
          paragraphs: englishStory.paragraphs
        }),
        "utf8"
      ),
      writeFile(
        path.join(rootDir, chineseRelativePath),
        toMarkdown({
          title: chineseStory.title,
          language: "zh",
          sourceUrl: chinese.url,
          sourceName: grimmSourceName,
          paragraphs: chineseStory.paragraphs
        }),
        "utf8"
      )
    ]);

    return {
      id: `grimm/${slug}`,
      slug,
      source: "grimm",
      sourceLabel: "Grimm",
      title: {
        en: englishStory.title,
        zh: chineseStory.title
      },
      paths: {
        en: englishRelativePath,
        zh: chineseRelativePath
      },
      sourceUrls: {
        en: english.url,
        zh: chinese.url
      },
      sourceNames: {
        en: grimmSourceName,
        zh: grimmSourceName
      },
      availableModes: ["text"],
      plannedModes: ["illustrated", "comic"]
    };
  });

  const stories = fetchedStories.filter(Boolean);

  return {
    stories,
    sourceCounts: {
      en: englishLinks.length,
      zh: chineseLinks.length,
      skippedPairs: pairs.length - stories.length
    }
  };
}

async function fetchArabianStories() {
  const [yigushiByTitle, ...bookHtmlEntries] = await Promise.all([
    fetchYigushiLinks(arabianChineseListUrl, 13),
    ...Object.entries(arabianBooks).map(async ([bookKey, url]) => [bookKey, await fetchWithRetry(url)])
  ]);
  const bookHtml = new Map(bookHtmlEntries);

  await cleanDirectoryFiles(path.join(contentDir, "source", "arabian"), [".txt", ".md"]);
  await cleanDirectoryFiles(path.join(contentDir, "translations", "zh", "arabian"), [".md"]);

  const stories = await mapConcurrent(arabianSelections, async (selection) => {
    const englishHtml = bookHtml.get(selection.book);

    if (!englishHtml) {
      throw new Error(`Missing Project Gutenberg book HTML for ${selection.book}`);
    }

    const chineseLink = findYigushiTitleMatch(selection.chineseTitles, yigushiByTitle);
    if (!chineseLink) {
      console.warn(`Skipping Arabian Nights story without Chinese match: ${selection.slug}`);
      return null;
    }

    const [englishStory, chinesePage] = await Promise.all([
      Promise.resolve(parseGutenbergStory(englishHtml, selection.book, selection)),
      fetchWithRetry(chineseLink.url)
    ]);
    const chineseStory = parseYigushiStory(chinesePage, chineseLink.url);
    const englishRelativePath = `content/source/arabian/${selection.slug}.md`;
    const chineseRelativePath = `content/translations/zh/arabian/${selection.slug}.md`;

    await Promise.all([
      mkdir(path.dirname(path.join(rootDir, englishRelativePath)), { recursive: true }),
      mkdir(path.dirname(path.join(rootDir, chineseRelativePath)), { recursive: true })
    ]);
    await Promise.all([
      writeFile(
        path.join(rootDir, englishRelativePath),
        toMarkdown({
          title: englishStory.title,
          language: "en",
          sourceUrl: englishStory.sourceUrl,
          sourceName: arabianSourceName,
          paragraphs: englishStory.paragraphs
        }),
        "utf8"
      ),
      writeFile(
        path.join(rootDir, chineseRelativePath),
        toMarkdown({
          title: chineseStory.title,
          language: "zh",
          sourceUrl: null,
          sourceName: arabianChineseSourceName,
          paragraphs: chineseStory.paragraphs
        }),
        "utf8"
      )
    ]);

    return {
      id: `arabian/${selection.slug}`,
      slug: selection.slug,
      source: "arabian",
      sourceLabel: "Arabian Nights",
      title: {
        en: englishStory.title,
        zh: chineseStory.title
      },
      paths: {
        en: englishRelativePath,
        zh: chineseRelativePath
      },
      sourceUrls: {
        en: englishStory.sourceUrl,
        zh: null
      },
      sourceNames: {
        en: arabianSourceName,
        zh: arabianChineseSourceName
      },
      availableModes: ["text"],
      plannedModes: ["illustrated", "comic"]
    };
  });

  return stories.filter(Boolean);
}

async function main() {
  await mkdir(sourceDir, { recursive: true });

  const existingIndex = await readExistingIndex();
  const andersenStories = await fetchAndersenStories(existingIndex);
  const { stories: grimmStories, sourceCounts } = await fetchGrimmStories(existingIndex);
  const arabianStories = await fetchArabianStories();
  const stories = [...grimmStories, ...andersenStories, ...arabianStories];
  const index = {
    schemaVersion: 2,
    sourceLists: {
      grimm: {
        en: grimmEnglishListUrl,
        zh: grimmChineseListUrl,
        discovered: sourceCounts,
        imported: grimmStories.length
      },
      andersen: {
        en: andersenEnglishListUrl,
        zh: andersenChineseListUrl,
        discovered: {
          en: 201
        },
        importedOnlyWhenBilingual: true,
        imported: andersenStories.length
      },
      arabian: {
        en: Object.values(arabianBooks),
        zh: arabianChineseListUrl,
        discovered: {
          selected: arabianSelections.length
        },
        importedOnlyWhenBilingual: true,
        imported: arabianStories.length
      }
    },
    expectedCounts: {
      grimm: grimmStories.length,
      andersen: andersenStories.length,
      arabian: arabianStories.length,
      total: stories.length
    },
    stories
  };

  await writeFile(indexPath, JSON.stringify(index, null, 2) + "\n", "utf8");
  console.log(
    `Fetched ${grimmStories.length} Grimm, ${andersenStories.length} Andersen, and ${arabianStories.length} Arabian Nights bilingual stories into content.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

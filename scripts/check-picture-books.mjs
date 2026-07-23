import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const sources = ["andersen", "arabian", "grimm"];
const metadataFiles = [
  path.join(rootDir, "lib", "pictureBooks.ts"),
  path.join(rootDir, "lib", "arabianPictureBooks.ts"),
  ...(await readdir(path.join(rootDir, "lib", "pictureBookMetadata"))).filter((name) => name.endsWith(".ts")).map((name) => path.join(rootDir, "lib", "pictureBookMetadata", name))
];

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const index = JSON.parse(await readFile(path.join(rootDir, "content", "stories.index.json"), "utf8"));
  const metadata = (await Promise.all(metadataFiles.map((filePath) => readFile(filePath, "utf8")))).join("\n");
  const storyIds = new Set(index.stories.map((story) => story.id));
  const metadataIds = new Set([...metadata.matchAll(/"((?:andersen|arabian|grimm)\/[^"\s]+)"\s*:/g)].map((match) => match[1]));
  const imageSources = [...metadata.matchAll(/imageSrc:\s*["`]\/picture-books\/((?:andersen|arabian|grimm)\/[^"`]+)["`]/g)]
    .map((match) => match[1])
    .filter((imageSource) => !imageSource.includes("${"));
  const errors = [];

  for (const storyId of storyIds) {
    if (!metadataIds.has(storyId)) errors.push(`Missing picture-book metadata: ${storyId}`);
  }
  for (const storyId of metadataIds) {
    if (!storyIds.has(storyId)) errors.push(`Picture-book metadata has no story: ${storyId}`);
  }

  for (const imageSource of imageSources) {
    if (!(await exists(path.join(rootDir, "public", "picture-books", imageSource)))) {
      errors.push(`Missing picture-book image: ${imageSource}`);
    }
  }

  for (const storyId of metadataIds) {
    const storyAssetDir = path.join(rootDir, "public", "picture-books", storyId);
    const assets = (await readdir(storyAssetDir).catch(() => [])).filter((name) => name.endsWith(".webp"));
    if (!assets.length) errors.push(`Picture-book metadata has no artwork: ${storyId}`);
  }

  for (const source of sources) {
    const sourceDir = path.join(rootDir, "public", "picture-books", source);
    for (const entry of await readdir(sourceDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const storyId = `${source}/${entry.name}`;
      if (!metadataIds.has(storyId)) errors.push(`Picture-book assets have no metadata: ${storyId}`);
    }
  }

  if (metadataIds.size !== storyIds.size) {
    errors.push(`Expected ${storyIds.size} picture books, found ${metadataIds.size}.`);
  }
  if (new Set(imageSources).size !== imageSources.length) {
    errors.push("Picture-book metadata contains duplicate image paths.");
  }

  if (errors.length) {
    console.error("Picture-book validation failed:");
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Picture-book check passed: ${storyIds.size} stories and ${imageSources.length} images are complete.`);
}

await main();

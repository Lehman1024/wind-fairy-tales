/**
 * Story detail reader with bilingual text, progress tracking, and source navigation.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/11 14:57
 */

"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Feather,
  Languages
} from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { LanguageMode, StoryDetail } from "../lib/stories";
import { syncDocumentMetadata } from "./documentMetadata";
import { localizedHref, readPreferredLanguage, savePreferredLanguage, syncDocumentLanguage } from "./languagePreference";
import { readReadingHistory, saveReadingProgress } from "./readingHistory";
import { FloatingTopButton, SiteFooter, SiteNav, useSiteTheme } from "./SiteChrome";

type StoryReaderProps = {
  story: StoryDetail;
};

type PictureBookScene = NonNullable<StoryDetail["pictureBook"]>["scenes"][number];
type PictureBookTextRange = NonNullable<PictureBookScene["textRanges"]>[number];

function sourceName(story: StoryDetail, language: LanguageMode) {
  if (language === "en") return story.sourceLabel;
  if (story.source === "grimm") return "格林童话";
  if (story.source === "andersen") return "安徒生童话";
  return "一千零一夜";
}

function titleFor(story: StoryDetail, language: LanguageMode) {
  return language === "zh" ? story.title.zh ?? story.title.en : story.title.en;
}

function sourceUrlFor(story: StoryDetail, language: LanguageMode) {
  return language === "zh" ? story.sourceUrls?.zh ?? null : story.sourceUrls?.en ?? null;
}

function sourceNameFor(story: StoryDetail, language: LanguageMode) {
  return language === "zh" ? story.sourceNames?.zh ?? null : story.sourceNames?.en ?? null;
}

function readCatalogParams() {
  const params = new URLSearchParams(window.location.search);
  const retainedParams: Record<string, string> = {};

  for (const key of ["q", "source", "tag"]) {
    const value = params.get(key);
    if (value) {
      retainedParams[key] = value;
    }
  }

  return retainedParams;
}

function textWeight(text: string) {
  return Array.from(text).length;
}

function distributeTextItems(items: string[], groupCount: number) {
  const groups: string[][] = Array.from({ length: groupCount }, () => []);
  let cursor = 0;
  let remainingWeight = items.reduce((total, item) => total + textWeight(item), 0);

  for (let index = 0; index < groupCount; index += 1) {
    const remainingGroups = groupCount - index;
    const targetWeight = remainingGroups > 0 ? remainingWeight / remainingGroups : 0;
    let groupWeight = 0;

    while (cursor < items.length) {
      const remainingItems = items.length - cursor;
      if (groups[index].length > 0 && remainingItems <= remainingGroups - 1) {
        break;
      }

      const nextItem = items[cursor];
      const nextWeight = textWeight(nextItem);
      if (remainingGroups > 1 && groups[index].length > 0 && groupWeight + nextWeight > targetWeight * 1.18) {
        break;
      }

      groups[index].push(nextItem);
      groupWeight += nextWeight;
      remainingWeight -= nextWeight;
      cursor += 1;
    }
  }

  return groups;
}

function splitSentences(paragraph: string) {
  const sentencePattern = /[^\u3002\uff01\uff1f.!?]+[\u3002\uff01\uff1f.!?'"”’）)]*|[^\u3002\uff01\uff1f.!?]+$/g;
  const matches = paragraph.match(sentencePattern);
  return matches?.map((sentence) => sentence.trim()).filter(Boolean) ?? [paragraph];
}

function sliceSentences(paragraph: string, sentenceStart = 0, sentenceEnd?: number) {
  const sentencePattern = /[^\u3002\uff01\uff1f.!?]+[\u3002\uff01\uff1f.!?'"鈥濃€欙級)]*|[^\u3002\uff01\uff1f.!?]+$/g;
  const matches = [...paragraph.matchAll(sentencePattern)];

  if (!matches.length) {
    return paragraph;
  }

  const selectedMatches = matches.slice(sentenceStart, sentenceEnd ?? matches.length);
  const firstMatch = selectedMatches[0];
  const lastMatch = selectedMatches[selectedMatches.length - 1];

  if (!firstMatch || !lastMatch) {
    return "";
  }

  const startIndex = firstMatch.index ?? 0;
  const endIndex = (lastMatch.index ?? 0) + lastMatch[0].length;

  return paragraph.slice(startIndex, endIndex).trim();
}

function groupStoryTextForScenes(paragraphs: string[], sceneCount: number) {
  if (sceneCount <= 0) {
    return [];
  }

  const units = paragraphs.flatMap((paragraph) => (textWeight(paragraph) > 260 ? splitSentences(paragraph) : [paragraph]));
  if (units.length >= sceneCount) {
    return distributeTextItems(units, sceneCount);
  }

  return distributeTextItems(paragraphs, sceneCount);
}

function textFromRange(paragraphs: string[], range: PictureBookTextRange) {
  const paragraph = paragraphs[range.paragraphIndex];
  if (!paragraph) {
    return null;
  }

  if (range.paragraphEnd !== undefined && range.sentenceStart === undefined && range.sentenceEnd === undefined) {
    return paragraphs.slice(range.paragraphIndex, range.paragraphEnd).join(" ");
  }

  if (range.sentenceStart === undefined && range.sentenceEnd === undefined) {
    return paragraph;
  }

  return sliceSentences(paragraph, range.sentenceStart ?? 0, range.sentenceEnd);
}

function textRangesForScene(scene: PictureBookScene, language: LanguageMode) {
  return scene.textRangesByLanguage?.[language] ?? scene.textRanges ?? [];
}

function groupPictureBookText(paragraphs: string[], pictureBook: NonNullable<StoryDetail["pictureBook"]>, language: LanguageMode) {
  const configuredGroups = pictureBook.scenes.map((scene) =>
    textRangesForScene(scene, language)
      .map((range) => textFromRange(paragraphs, range))
      .filter((item): item is string => Boolean(item))
  );

  const normalizeText = (items: string[]) => items.join(" ").replace(/\s+/g, "");
  const configuredText = normalizeText(configuredGroups.flat());
  const sourceText = normalizeText(paragraphs);

  if (configuredGroups.every((group) => group.length > 0) && configuredText === sourceText) {
    return configuredGroups;
  }

  return groupStoryTextForScenes(paragraphs, pictureBook.scenes.length);
}

export function StoryReader({ story }: StoryReaderProps) {
  const [language, setLanguage] = useState<LanguageMode>("zh");
  const [catalogParams, setCatalogParams] = useState<Record<string, string>>({});
  const [progress, setProgress] = useState(0);
  const { nightMode, toggleTheme } = useSiteTheme();
  const resumePendingRef = useRef(false);
  const paragraphs = language === "zh" && story.body.zh.length ? story.body.zh : story.body.en;
  const sourceUrl = sourceUrlFor(story, language);
  const sourceCredit = sourceNameFor(story, language);
  const pictureBook = story.pictureBook;
  const pictureBookTextGroups = pictureBook ? groupPictureBookText(paragraphs, pictureBook, language) : [];

  useEffect(() => {
    const title = titleFor(story, language);
    syncDocumentLanguage(language);
    syncDocumentMetadata({
      title: `${title} | ${language === "zh" ? "追风童话故事集" : "Wind Fairy Tales"}`,
      description:
        language === "zh"
          ? `${sourceName(story, language)}《${title}》，支持中文和英文阅读。`
          : `${title} from ${sourceName(story, language)}, available for Chinese and English reading.`
    });
  }, [language, story]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preferredLanguage = readPreferredLanguage();

    if (preferredLanguage) {
      setLanguage(preferredLanguage);
    }

    setCatalogParams(readCatalogParams());

    if (params.get("resume") === "1") {
      const item = readReadingHistory().find((historyItem) => historyItem.id === story.id);
      if (item && item.progress > 3) {
        resumePendingRef.current = true;
        window.setTimeout(() => {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          window.scrollTo({ top: maxScroll * (item.progress / 100), behavior: "smooth" });
          window.setTimeout(() => {
            resumePendingRef.current = false;
          }, 600);
        }, 280);
      }
    }
  }, [story.id]);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      frame = window.requestAnimationFrame(() => {
        if (resumePendingRef.current) {
          return;
        }

        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const nextProgress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        setProgress(Math.round(nextProgress));
        saveReadingProgress(story, language, nextProgress);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [language, story]);

  function updateLanguage(nextLanguage: LanguageMode) {
    setLanguage(nextLanguage);
    savePreferredLanguage(nextLanguage);

    const params = new URLSearchParams(window.location.search);
    params.set("lang", nextLanguage);
    params.delete("resume");
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  }

  function handleCatalogNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    window.location.assign(localizedHref("/", language, readCatalogParams()));
  }

  const sourceFooter = (
    <footer className="reader-source">
      <span>{language === "zh" ? "原文链接：" : "Original source: "}</span>
      {sourceUrl ? (
        <a href={sourceUrl} rel="noreferrer" target="_blank">
          {sourceUrl}
        </a>
      ) : sourceCredit ? (
        <span>{sourceCredit}</span>
      ) : (
        <span>{language === "zh" ? "暂无" : "Unavailable"}</span>
      )}
    </footer>
  );

  return (
    <main className={`page story-page ${nightMode ? "page--night" : ""}`}>
      <div className="reading-progress" aria-label={language === "zh" ? "阅读进度" : "Reading progress"}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <SiteNav
        homeHref={localizedHref("/", language, catalogParams)}
        language={language}
        nightMode={nightMode}
        onHomeClick={handleCatalogNavigation}
        onLanguageChange={updateLanguage}
        onThemeToggle={toggleTheme}
      />

      <section className="story-hero">
        <div className="story-hero__inner">
          <Link className="back-link" href={localizedHref("/", language, catalogParams)} onClick={handleCatalogNavigation}>
            <ArrowLeft aria-hidden="true" size={18} />
            {language === "zh" ? "返回目录" : "Back to catalog"}
          </Link>
          <div className="story-title-block">
            <div className="eyebrow">
              <BookOpen aria-hidden="true" size={16} />
              {sourceName(story, language)}
            </div>
            <h1>{titleFor(story, language)}</h1>
            {language === "zh" ? <p>{story.title.en}</p> : story.title.zh ? <p>{story.title.zh}</p> : null}
          </div>
          <div className="story-meta-row">
            <span>
              <Feather aria-hidden="true" size={15} />
              {language === "zh"
                ? `约 ${story.zhCharCount.toLocaleString()} 字`
                : `${story.wordCount.toLocaleString()} English words`}
            </span>
            <span>
              {pictureBook
                ? language === "zh"
                  ? `${pictureBook.scenes.length.toLocaleString()} 个插图场景`
                  : `${pictureBook.scenes.length.toLocaleString()} illustrated scenes`
                : language === "zh"
                  ? `${story.body.zh.length.toLocaleString()} 段中文内容`
                  : `${story.paragraphCount.toLocaleString()} source paragraphs`}
            </span>
            <span>
              <Languages aria-hidden="true" size={15} />
              {language === "zh" ? "当前中文" : "English"}
            </span>
          </div>
        </div>
      </section>

      {pictureBook ? (
        <section className="picture-book-shell" aria-label={language === "zh" ? "绘本阅读" : "Picture-book reading"}>
          <article className="picture-book">
            {pictureBook.scenes.map((scene, index) => (
              <section className={`picture-book-scene ${index % 2 ? "picture-book-scene--reverse" : ""}`} key={scene.imageSrc}>
                <figure className="picture-book-scene__art">
                  <img
                    alt={language === "zh" ? scene.alt.zh : scene.alt.en}
                    height={1086}
                    loading={index === 0 ? "eager" : "lazy"}
                    src={scene.imageSrc}
                    width={1448}
                  />
                </figure>
                <div className={`picture-book-scene__text ${language === "zh" ? "picture-book-scene__text--zh" : ""}`}>
                  {(pictureBookTextGroups[index] ?? []).map((paragraph, paragraphIndex) => (
                    <p key={`${index}-${paragraphIndex}`}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
            {sourceFooter}
          </article>
        </section>
      ) : (
        <section className="reader-shell">
          <article className={`reader ${language === "zh" ? "reader--zh" : "reader--en"}`}>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
            {sourceFooter}
          </article>
        </section>
      )}

      <nav className="story-nav" aria-label="Story navigation">
        {story.previous ? (
          <Link className="story-nav__link story-nav__link--previous" href={localizedHref(`/stories/${story.previous.source}/${story.previous.slug}`, language, catalogParams)}>
            <span className="story-nav__icon">
              <ArrowLeft aria-hidden="true" size={18} />
            </span>
            <span className="story-nav__copy">
              <small>{language === "zh" ? "上一篇童话" : "Previous story"}</small>
              <strong>{language === "zh" ? story.previous.title.zh ?? story.previous.title.en : story.previous.title.en}</strong>
            </span>
          </Link>
        ) : (
          <span className="story-nav__placeholder" />
        )}
        {story.next ? (
          <Link className="story-nav__link story-nav__link--next" href={localizedHref(`/stories/${story.next.source}/${story.next.slug}`, language, catalogParams)}>
            <span className="story-nav__copy">
              <small>{language === "zh" ? "下一篇童话" : "Next story"}</small>
              <strong>{language === "zh" ? story.next.title.zh ?? story.next.title.en : story.next.title.en}</strong>
            </span>
            <span className="story-nav__icon">
              <ArrowRight aria-hidden="true" size={18} />
            </span>
          </Link>
        ) : (
          <span className="story-nav__placeholder" />
        )}
      </nav>

      <SiteFooter language={language} />
      <FloatingTopButton language={language} />
    </main>
  );
}

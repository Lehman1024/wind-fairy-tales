/**
 * Story detail reader with bilingual text, progress tracking, and source navigation.
 *
 * @author Lehman+AI
 * @site https://www.lehman.top
 * @since 2026/06/11 14:57
 */

"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  BookOpen,
  Feather,
  Timer
} from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import type { LanguageMode, StoryDetail } from "../lib/stories";
import { syncDocumentMetadata } from "./documentMetadata";
import { localizedHref, readPreferredLanguage, savePreferredLanguage, syncDocumentLanguage } from "./languagePreference";
import { PageLoader } from "./PageLoader";
import { readReadingHistory, saveReadingProgress } from "./readingHistory";
import { FloatingTopButton, SiteFooter, SiteNav, useSiteTheme } from "./SiteChrome";

type StoryReaderProps = {
  story: StoryDetail;
};

type PictureBookScene = NonNullable<StoryDetail["pictureBook"]>["scenes"][number];
type PictureBookTextRange = NonNullable<PictureBookScene["textRanges"]>[number];
type PictureBookLayout = "paged" | "spread";

type PictureBookIllustrationProps = {
  alt: string;
  src: string;
  statusLabel: string;
  onReadyChange?: (src: string, ready: boolean) => void;
};

function PictureBookIllustration({ alt, src, statusLabel, onReadyChange }: PictureBookIllustrationProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    setIsLoaded(false);
    setHasError(false);
    onReadyChange?.(src, false);

    const image = imageRef.current;
    if (!image) {
      return;
    }

    const markReady = (error = false) => {
      setHasError(error);
      setIsLoaded(true);
      onReadyChange?.(src, true);
    };

    if (image.complete) {
      if (image.naturalWidth > 0) {
        markReady(false);
      } else {
        markReady(true);
      }
      return;
    }

    const handleLoad = () => markReady(false);
    const handleError = () => markReady(true);

    image.addEventListener("load", handleLoad);
    image.addEventListener("error", handleError);

    return () => {
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", handleError);
    };
  }, [onReadyChange, src]);

  return (
    <div
      aria-busy={!isLoaded}
      className={`picture-book-image ${isLoaded ? "is-loaded" : ""} ${hasError ? "has-error" : ""}`}
    >
      <div aria-hidden="true" className="picture-book-image__placeholder">
        <span className="picture-book-image__glow" />
        <span className="picture-book-image__status">{statusLabel}</span>
      </div>
      <img
        alt={alt}
        decoding="async"
        height={1086}
        loading="eager"
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
          onReadyChange?.(src, true);
        }}
        onLoad={() => {
          setIsLoaded(true);
          onReadyChange?.(src, true);
        }}
        ref={imageRef}
        src={src}
        width={1448}
      />
    </div>
  );
}

function sourceName(story: StoryDetail, language: LanguageMode) {
  if (language === "en") return story.sourceLabel;
  if (story.source === "grimm") return "格林童话";
  if (story.source === "andersen") return "安徒生童话";
  return "一千零一夜";
}

function titleFor(story: StoryDetail, language: LanguageMode) {
  return language === "zh" ? story.title.zh ?? story.title.en : story.title.en;
}

function readCatalogParams() {
  const params = new URLSearchParams(window.location.search);
  const retainedParams: Record<string, string> = {};

  for (const key of ["q", "source", "tag", "sort", "order"]) {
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

function readingMinutes(story: StoryDetail, language: LanguageMode) {
  const contentLength = language === "zh" && story.body.zh.length ? story.zhCharCount : story.wordCount;
  const pace = language === "zh" ? 450 : 220;
  return Math.max(1, Math.ceil(contentLength / pace));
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
  const sentencePattern = /[^\u3002\uff01\uff1f.!?]+[\u3002\uff01\uff1f.!?'"”’）)]*|[^\u3002\uff01\uff1f.!?]+$/g;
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
  const [pictureBookLayout, setPictureBookLayout] = useState<PictureBookLayout>("spread");
  const [pictureBookPage, setPictureBookPage] = useState(0);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imageReadyMap, setImageReadyMap] = useState<Record<string, boolean>>({});
  const [isReadingReady, setIsReadingReady] = useState(false);
  const { nightMode, toggleTheme } = useSiteTheme();
  const resumePendingRef = useRef(false);
  const paragraphs = language === "zh" && story.body.zh.length ? story.body.zh : story.body.en;
  const pictureBook = story.pictureBook;
  const pictureBookTextGroups = pictureBook ? groupPictureBookText(paragraphs, pictureBook, language) : [];
  const activePictureBookLayout: PictureBookLayout = isCompactViewport ? "spread" : pictureBookLayout;
  const activeScene = pictureBook?.scenes[pictureBookPage];

  const visibleScenes = useMemo(() => {
    if (!pictureBook) {
      return [] as Array<{ scene: PictureBookScene; index: number }>;
    }

    if (activePictureBookLayout === "paged" && activeScene) {
      return [{ scene: activeScene, index: pictureBookPage }];
    }

    return pictureBook.scenes.map((scene, index) => ({ scene, index }));
  }, [activePictureBookLayout, activeScene, pictureBook, pictureBookPage]);

  const requiredImageSrcs = useMemo(() => visibleScenes.map(({ scene }) => scene.imageSrc), [visibleScenes]);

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
      }
    }
  }, [story.id]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const updateViewport = () => setIsCompactViewport(query.matches);

    updateViewport();
    query.addEventListener("change", updateViewport);

    return () => query.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    setPictureBookPage(0);
  }, [story.id]);

  useEffect(() => {
    setIsReadingReady(false);
    setImageReadyMap({});
  }, [activePictureBookLayout, pictureBookPage, story.id]);

  useEffect(() => {
    setIsReadingReady(false);
  }, [language]);

  useEffect(() => {
    if (!pictureBook) {
      const frame = window.requestAnimationFrame(() => setIsReadingReady(true));
      return () => window.cancelAnimationFrame(frame);
    }

    if (!requiredImageSrcs.length) {
      setIsReadingReady(false);
      return;
    }

    const allReady = requiredImageSrcs.every((src) => imageReadyMap[src]);
    if (allReady) {
      setIsReadingReady(true);
      return;
    }

    // Cached images may already be complete after language-only switches.
    const frame = window.requestAnimationFrame(() => {
      const nodes = document.querySelectorAll<HTMLImageElement>(".picture-book-image img");
      const completeMap: Record<string, boolean> = {};
      nodes.forEach((image) => {
        if (image.currentSrc || image.src) {
          completeMap[image.getAttribute("src") || image.currentSrc] = image.complete && image.naturalWidth > 0;
        }
      });

      setImageReadyMap((current) => {
        let changed = false;
        const next = { ...current };
        for (const src of requiredImageSrcs) {
          if (!next[src] && completeMap[src]) {
            next[src] = true;
            changed = true;
          }
        }
        return changed ? next : current;
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [imageReadyMap, language, pictureBook, requiredImageSrcs]);

  useEffect(() => {
    if (!isReadingReady || !resumePendingRef.current) {
      return;
    }

    const item = readReadingHistory().find((historyItem) => historyItem.id === story.id);
    if (!item || item.progress <= 3) {
      resumePendingRef.current = false;
      return;
    }

    const timer = window.setTimeout(() => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: maxScroll * (item.progress / 100), behavior: "smooth" });
      window.setTimeout(() => {
        resumePendingRef.current = false;
      }, 600);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [isReadingReady, story.id]);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      frame = window.requestAnimationFrame(() => {
        if (resumePendingRef.current || !isReadingReady) {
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
  }, [isReadingReady, language, story]);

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
    const retained = { ...readCatalogParams(), ...catalogParams };
    window.location.assign(localizedHref("/", language, retained));
  }

  function handleImageReadyChange(src: string, ready: boolean) {
    setImageReadyMap((current) => {
      if (current[src] === ready) {
        return current;
      }

      return { ...current, [src]: ready };
    });
  }

  function goToPictureBookPage(nextPage: number) {
    if (!pictureBook || nextPage < 0 || nextPage >= pictureBook.scenes.length) {
      return;
    }

    setPictureBookPage(nextPage);
    window.requestAnimationFrame(() => {
      document.querySelector(".picture-book-shell")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const catalogHref = localizedHref("/", language, catalogParams);

  return (
    <main
      className={`page story-page ${pictureBook ? `story-page--picture-book story-page--picture-book-${activePictureBookLayout}` : ""
        } ${nightMode ? "page--night" : ""} ${isReadingReady ? "is-reading-ready" : "is-reading-pending"}`}
    >
      {!isReadingReady ? (
        <PageLoader
          detail={language === "zh" ? "插画与正文准备好后即可阅读" : "Reading unlocks when text and art are ready"}
          language={language}
          message={language === "zh" ? "正在准备这篇童话" : "Preparing this tale"}
          overlay
          transparent
        />
      ) : null}

      <div
        aria-label={language === "zh" ? "阅读进度" : "Reading progress"}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progress}
        className="reading-progress"
        role="progressbar"
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      <SiteNav
        homeHref={catalogHref}
        language={language}
        nightMode={nightMode}
        onHomeClick={handleCatalogNavigation}
        onLanguageChange={updateLanguage}
        onThemeToggle={toggleTheme}
      />

      <section className="story-hero">
        <div className="story-hero__inner">
          <div className="story-hero__topline">
            <Link className="back-link" href={catalogHref} onClick={handleCatalogNavigation}>
              <ArrowLeft aria-hidden="true" size={18} />
              {language === "zh" ? "返回目录" : "Back to catalog"}
            </Link>
            {pictureBook ? (
              <div aria-label={language === "zh" ? "阅读布局" : "Reading layout"} className="picture-book-layout-switch" role="group">
                <button
                  aria-pressed={pictureBookLayout === "paged"}
                  className={pictureBookLayout === "paged" ? "is-active" : ""}
                  onClick={() => setPictureBookLayout("paged")}
                  type="button"
                >
                  <BookOpen aria-hidden="true" size={16} />
                  {language === "zh" ? "绘本分页" : "Picture pages"}
                </button>
                <button
                  aria-pressed={pictureBookLayout === "spread"}
                  className={pictureBookLayout === "spread" ? "is-active" : ""}
                  onClick={() => setPictureBookLayout("spread")}
                  type="button"
                >
                  <ArrowLeftRight aria-hidden="true" size={16} />
                  {language === "zh" ? "交错阅读" : "Spread view"}
                </button>
              </div>
            ) : null}
          </div>
          <div className="story-title-block">
            <div className="eyebrow">
              <BookOpen aria-hidden="true" size={16} />
              {sourceName(story, language)}
            </div>
            <h1>{titleFor(story, language)}</h1>
          </div>
          <div className="story-meta-row">
            <span>
              <Feather aria-hidden="true" size={15} />
              {language === "zh"
                ? `约 ${story.zhCharCount.toLocaleString()} 字`
                : `${story.wordCount.toLocaleString()} English words`}
            </span>
            <span>
              <Timer aria-hidden="true" size={15} />
              {language === "zh" ? `约 ${readingMinutes(story, language)} 分钟读完` : `About ${readingMinutes(story, language)} min read`}
            </span>
          </div>
        </div>
      </section>

      {pictureBook ? (
        <section
          className={`picture-book-shell picture-book-shell--${activePictureBookLayout}`}
          aria-label={language === "zh" ? "绘本阅读" : "Picture-book reading"}
          aria-hidden={!isReadingReady}
        >
          <article className={`picture-book picture-book--${activePictureBookLayout}`}>
            {visibleScenes.map(({ scene, index }) => (
              <section
                className={`picture-book-scene picture-book-scene--${activePictureBookLayout} ${activePictureBookLayout === "spread" && index % 2 ? "picture-book-scene--reverse" : ""
                  }`}
                key={`${activePictureBookLayout}-${scene.imageSrc}`}
              >
                <figure className="picture-book-scene__art">
                  <PictureBookIllustration
                    alt={language === "zh" ? scene.alt.zh : scene.alt.en}
                    onReadyChange={handleImageReadyChange}
                    src={scene.imageSrc}
                    statusLabel={language === "zh" ? "插画正在展开" : "Opening illustration"}
                  />
                </figure>
                <div className={`picture-book-scene__text ${language === "zh" ? "picture-book-scene__text--zh" : ""}`}>
                  {(pictureBookTextGroups[index] ?? []).map((paragraph, paragraphIndex) => (
                    <p key={`${index}-${paragraphIndex}`}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </article>
          {activePictureBookLayout === "paged" ? (
            <nav className="picture-book-pagination" aria-label={language === "zh" ? "绘本分页" : "Picture-book pagination"}>
              <button disabled={pictureBookPage === 0 || !isReadingReady} onClick={() => goToPictureBookPage(pictureBookPage - 1)} type="button">
                <ArrowLeft aria-hidden="true" size={17} />
                {language === "zh" ? "上一页" : "Previous"}
              </button>
              <span aria-live="polite">
                {language === "zh"
                  ? `第 ${pictureBookPage + 1} / ${pictureBook.scenes.length} 页`
                  : `${pictureBookPage + 1} / ${pictureBook.scenes.length}`}
              </span>
              <button
                disabled={pictureBookPage === pictureBook.scenes.length - 1 || !isReadingReady}
                onClick={() => goToPictureBookPage(pictureBookPage + 1)}
                type="button"
              >
                {language === "zh" ? "下一页" : "Next"}
                <ArrowRight aria-hidden="true" size={17} />
              </button>
            </nav>
          ) : null}
        </section>
      ) : (
        <section className="reader-shell" aria-hidden={!isReadingReady}>
          <aside className="reader-rail" aria-label={language === "zh" ? "本篇阅读进度" : "Reading progress"}>
            <span className="reader-rail__label">{language === "zh" ? "本篇阅读" : "Reading"}</span>
            <strong>{progress}%</strong>
            <span
              aria-label={language === "zh" ? `阅读进度 ${progress}%` : `Reading progress ${progress}%`}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={progress}
              className="reader-rail__track"
              role="progressbar"
            >
              <span style={{ height: `${progress}%` }} />
            </span>
            <span className="reader-rail__time">
              <Timer aria-hidden="true" size={14} />
              {language === "zh" ? `${readingMinutes(story, language)} 分钟` : `${readingMinutes(story, language)} min`}
            </span>
          </aside>
          <article className={`reader ${language === "zh" ? "reader--zh" : "reader--en"}`}>
            {paragraphs.map((paragraph, index) => (
              <p className={index === 0 ? "reader__lead" : undefined} key={index}>
                {paragraph}
              </p>
            ))}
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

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
import { localizedHref, readPreferredLanguage, savePreferredLanguage } from "./languagePreference";
import { readReadingHistory, saveReadingProgress } from "./readingHistory";
import { FloatingTopButton, SiteFooter, SiteNav, useSiteTheme } from "./SiteChrome";

type StoryReaderProps = {
  story: StoryDetail;
};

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

export function StoryReader({ story }: StoryReaderProps) {
  const [language, setLanguage] = useState<LanguageMode>("zh");
  const [catalogParams, setCatalogParams] = useState<Record<string, string>>({});
  const [progress, setProgress] = useState(0);
  const { nightMode, toggleTheme } = useSiteTheme();
  const resumePendingRef = useRef(false);
  const paragraphs = language === "zh" && story.body.zh.length ? story.body.zh : story.body.en;
  const sourceUrl = sourceUrlFor(story, language);
  const sourceCredit = sourceNameFor(story, language);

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
              {language === "zh"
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

      <section className="reader-shell">
        <article className={`reader ${language === "zh" ? "reader--zh" : "reader--en"}`}>
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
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
        </article>
      </section>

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

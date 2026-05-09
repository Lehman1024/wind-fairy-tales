"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Feather,
  Languages,
  Lock,
  MessageSquareText,
  Search,
  Sparkles,
  Tag,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { LanguageMode, StoryIntentTag, StorySummary } from "../lib/stories";
import { localizedHref, readPreferredLanguage, savePreferredLanguage } from "./languagePreference";
import { readReadingHistory, type ReadingHistoryItem } from "./readingHistory";
import { FloatingTopButton, SiteFooter, SiteNav, useSiteTheme } from "./SiteChrome";

type SourceFilter = "all" | "grimm" | "andersen" | "arabian";
type IntentFilter = "all" | StoryIntentTag;

type HomeCatalogProps = {
  stories: StorySummary[];
  stats: {
    total: number;
    translated: number;
    missing: number;
    grimm: number;
    andersen: number;
    arabian: number;
  };
};

const sourceTabs: Array<{ value: SourceFilter; zh: string; en: string }> = [
  { value: "all", zh: "全部", en: "All" },
  { value: "grimm", zh: "格林", en: "Grimm" },
  { value: "andersen", zh: "安徒生", en: "Andersen" },
  { value: "arabian", zh: "一千零一夜", en: "Arabian Nights" }
];

const intentTabs: Array<{ value: IntentFilter; zh: string; en: string }> = [
  { value: "all", zh: "全部主题", en: "All moods" },
  { value: "short", zh: "短篇", en: "Short" },
  { value: "bedtime", zh: "睡前", en: "Bedtime" },
  { value: "classic", zh: "经典", en: "Classic" },
  { value: "adventure", zh: "冒险", en: "Adventure" },
  { value: "gentle", zh: "温柔", en: "Gentle" },
  { value: "princess", zh: "公主", en: "Princess" }
];

const recommendationSlugs = [
  "the_emperors_new_clothes",
  "the_little_match_girl",
  "the_snow_queen",
  "the_ugly_duckling",
  "cinderella",
  "little_red_riding_hood",
  "aladdin_and_the_wonderful_lamp",
  "the_story_of_ali_baba_and_the_forty_thieves"
];

function isSourceFilter(value: string | null): value is SourceFilter {
  return value === "all" || value === "grimm" || value === "andersen" || value === "arabian";
}

function isIntentFilter(value: string | null): value is IntentFilter {
  return intentTabs.some((tab) => tab.value === value);
}

function storyTitle(story: StorySummary, language: LanguageMode) {
  return language === "zh" ? story.title.zh ?? story.title.en : story.title.en;
}

function sourceName(story: StorySummary, language: LanguageMode) {
  if (language === "en") return story.sourceLabel;
  if (story.source === "grimm") return "格林童话";
  if (story.source === "andersen") return "安徒生童话";
  return "一千零一夜";
}

function shortSourceName(source: StorySummary["source"] | ReadingHistoryItem["source"], language: LanguageMode) {
  if (source === "grimm") return language === "zh" ? "格林" : "Grimm";
  if (source === "andersen") return language === "zh" ? "安徒生" : "Andersen";
  return language === "zh" ? "一千零一夜" : "Arabian Nights";
}

function historyTitle(item: ReadingHistoryItem, language: LanguageMode) {
  return language === "zh" ? item.title.zh ?? item.title.en : item.title.en;
}

function formatLastRead(timestamp: number, language: LanguageMode) {
  const minutes = Math.max(1, Math.round((Date.now() - timestamp) / 60000));

  if (minutes < 60) {
    return language === "zh" ? `${minutes} 分钟前` : `${minutes}m ago`;
  }

  const hours = Math.round(minutes / 60);
  if (hours < 24) {
    return language === "zh" ? `${hours} 小时前` : `${hours}h ago`;
  }

  const days = Math.round(hours / 24);
  return language === "zh" ? `${days} 天前` : `${days}d ago`;
}

export function HomeCatalog({ stories, stats }: HomeCatalogProps) {
  const [source, setSource] = useState<SourceFilter>("all");
  const [activeIntent, setActiveIntent] = useState<IntentFilter>("all");
  const [language, setLanguage] = useState<LanguageMode>("zh");
  const [query, setQuery] = useState("");
  const [recentItems, setRecentItems] = useState<ReadingHistoryItem[]>([]);
  const [isReady, setIsReady] = useState(false);
  const { nightMode, toggleTheme } = useSiteTheme();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preferredLanguage = readPreferredLanguage();
    const sourceParam = params.get("source");
    const tagParam = params.get("tag");

    if (preferredLanguage) {
      setLanguage(preferredLanguage);
    }

    if (isSourceFilter(sourceParam)) {
      setSource(sourceParam);
    }

    if (isIntentFilter(tagParam)) {
      setActiveIntent(tagParam);
    }

    setQuery(params.get("q") ?? "");
    setRecentItems(readReadingHistory());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const params = new URLSearchParams();
    params.set("lang", language);

    if (query.trim()) {
      params.set("q", query.trim());
    }

    if (source !== "all") {
      params.set("source", source);
    }

    if (activeIntent !== "all") {
      params.set("tag", activeIntent);
    }

    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, "", nextUrl);
    }

    savePreferredLanguage(language);
  }, [activeIntent, isReady, language, query, source]);

  function updateLanguage(nextLanguage: LanguageMode) {
    setLanguage(nextLanguage);
  }

  function clearSearchState() {
    setQuery("");
    setSource("all");
    setActiveIntent("all");
  }

  const catalogParams = {
    q: query.trim() || undefined,
    source: source !== "all" ? source : undefined,
    tag: activeIntent !== "all" ? activeIntent : undefined
  };

  const recommendedStories = useMemo(
    () =>
      recommendationSlugs
        .map((slug) => stories.find((story) => story.slug === slug))
        .filter((story): story is StorySummary => Boolean(story))
        .slice(0, 4),
    [stories]
  );

  const filteredStories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return stories.filter((story) => {
      if (source !== "all" && story.source !== source) {
        return false;
      }

      if (activeIntent !== "all" && !story.tags.includes(activeIntent)) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return [story.title.en, story.title.zh, story.sourceLabel]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(normalizedQuery));
    });
  }, [activeIntent, query, source, stories]);

  const searchBox = (
    <div className="search-field">
      <Search aria-hidden="true" size={18} />
      <input
        aria-label="Search stories"
        placeholder={language === "zh" ? "搜索童话标题" : "Search story titles"}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {query ? (
        <button aria-label={language === "zh" ? "清空搜索" : "Clear search"} onClick={() => setQuery("")} type="button">
          <X aria-hidden="true" size={16} />
        </button>
      ) : null}
    </div>
  );

  return (
    <main className={`page ${nightMode ? "page--night" : ""}`}>
      <SiteNav
        homeHref={localizedHref("/", language, catalogParams)}
        language={language}
        nightMode={nightMode}
        onLanguageChange={updateLanguage}
        onThemeToggle={toggleTheme}
      />

      <section className="catalog-hero">
        <div className="catalog-hero__visual" aria-hidden="true">
          <img src="/brand/storybook-mark.svg" alt="" />
        </div>
        <div className="catalog-hero__content">
          <div className="eyebrow">
            <Sparkles aria-hidden="true" size={16} />
            {language === "zh" ? "儿童故事图书馆" : "Children's Story Library"}
          </div>
          <h1>{language === "zh" ? "打开一座双语童话森林" : "A Bilingual Forest of Fairy Tales"}</h1>
          <div className="mobile-quick-search">{searchBox}</div>
        </div>
        <div className="stat-strip" aria-label="Corpus statistics">
          <span>
            <strong>{stats.total}</strong>
            {language === "zh" ? "篇童话" : "Stories"}
          </span>
          <span>
            <strong>{stats.grimm}</strong>
            {language === "zh" ? "格林" : "Grimm"}
          </span>
          <span>
            <strong>{stats.andersen}</strong>
            {language === "zh" ? "安徒生" : "Andersen"}
          </span>
          <span>
            <strong>{stats.arabian}</strong>
            {language === "zh" ? "一千零一夜" : "Arabian Nights"}
          </span>
        </div>
      </section>

      {recentItems.length ? (
        <section className="continue-panel" aria-label={language === "zh" ? "继续阅读" : "Continue reading"}>
          <div className="section-heading">
            <span>
              <Clock aria-hidden="true" size={18} />
              {language === "zh" ? "继续阅读" : "Continue reading"}
            </span>
          </div>
          <div className="continue-list">
            {recentItems.slice(0, 3).map((item) => (
              <Link
                className="continue-card"
                href={localizedHref(`/stories/${item.source}/${item.slug}`, item.language, { resume: "1" })}
                key={item.id}
              >
                <div>
                  <span>{shortSourceName(item.source, language)}</span>
                  <strong>{historyTitle(item, language)}</strong>
                </div>
                <div className="mini-progress" aria-hidden="true">
                  <span style={{ width: `${item.progress}%` }} />
                </div>
                <small>
                  {language === "zh" ? `读到 ${item.progress}% · ${formatLastRead(item.updatedAt, language)}` : `${item.progress}% · ${formatLastRead(item.updatedAt, language)}`}
                </small>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="toolbar" aria-label="Catalog controls">
        <div className="toolbar-search">{searchBox}</div>

        <div className="segmented-control" aria-label="Source filter">
          {sourceTabs.map((tab) => (
            <button
              className={source === tab.value ? "is-active" : ""}
              key={tab.value}
              onClick={() => setSource(tab.value)}
              type="button"
            >
              <BookOpen aria-hidden="true" size={16} />
              {language === "zh" ? tab.zh : tab.en}
            </button>
          ))}
        </div>

        <div className="intent-row" aria-label={language === "zh" ? "阅读主题筛选" : "Reading mood filters"}>
          {intentTabs.map((tab) => (
            <button
              className={activeIntent === tab.value ? "is-active" : ""}
              key={tab.value}
              onClick={() => setActiveIntent(tab.value)}
              type="button"
            >
              <Tag aria-hidden="true" size={15} />
              {language === "zh" ? tab.zh : tab.en}
            </button>
          ))}
        </div>

        <div className="mode-row" aria-label="Version modes">
          <span className="mode-chip mode-chip--active">
            <MessageSquareText aria-hidden="true" size={16} />
            {language === "zh" ? "文本" : "Text"}
          </span>
          <span className="mode-chip mode-chip--future" aria-disabled="true">
            <Lock aria-hidden="true" size={15} />
            {language === "zh" ? "插画 即将开放" : "Illustrated soon"}
          </span>
          <span className="mode-chip mode-chip--future" aria-disabled="true">
            <Lock aria-hidden="true" size={15} />
            {language === "zh" ? "漫画 即将开放" : "Comic soon"}
          </span>
        </div>
      </section>

      <section className="result-header" aria-live="polite">
        <span>
          {filteredStories.length.toLocaleString()} {language === "zh" ? "篇故事" : "stories"}
        </span>
        <span>
          <Languages aria-hidden="true" size={15} />
          {language === "zh" ? "顶部可切换中文/英文" : "Switch Chinese/English in the top nav"}
        </span>
      </section>

      {filteredStories.length ? (
        <section className="story-grid" aria-label="Story list">
          {filteredStories.map((story) => (
            <Link
              className="story-card"
              href={localizedHref(`/stories/${story.source}/${story.slug}`, language, catalogParams)}
              key={story.id}
            >
              <div>
                <div className="story-card__source">{sourceName(story, language)}</div>
                <h2>{storyTitle(story, language)}</h2>
              </div>
              <div className="story-card__meta">
                <span>
                  <Feather aria-hidden="true" size={15} />
                  {language === "zh"
                    ? `约 ${story.zhCharCount.toLocaleString()} 字`
                    : `${story.wordCount.toLocaleString()} words`}
                </span>
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <section className="empty-state" aria-label={language === "zh" ? "没有搜索结果" : "No results"}>
          <div>
            <Search aria-hidden="true" size={32} />
            <h2>{language === "zh" ? "暂时没有找到这个故事" : "No stories found"}</h2>
            <p>{language === "zh" ? "可以清空筛选，或换一个更短的关键词试试。" : "Clear the filters or try a shorter keyword."}</p>
            <button onClick={clearSearchState} type="button">
              <X aria-hidden="true" size={16} />
              {language === "zh" ? "清空搜索和筛选" : "Clear search and filters"}
            </button>
          </div>
          <div className="empty-recommendations">
            <span>{language === "zh" ? "也可以先读这些" : "Try these instead"}</span>
            {recommendedStories.map((story) => (
              <Link href={localizedHref(`/stories/${story.source}/${story.slug}`, language)} key={story.id}>
                {storyTitle(story, language)}
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            ))}
          </div>
        </section>
      )}

      <SiteFooter language={language} />
      <FloatingTopButton language={language} />
    </main>
  );
}

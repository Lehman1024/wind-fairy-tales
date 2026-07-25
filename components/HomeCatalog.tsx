/**
 * Interactive bilingual fairy-tale catalog page with search, filters, and reading history.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/11 10:36
 */

"use client";

import Link from "next/link";
import {
  ArrowDownAZ,
  ArrowDownNarrowWide,
  ArrowRight,
  ArrowUpAZ,
  ArrowUpNarrowWide,
  BookHeart,
  BookOpen,
  Clock,
  Feather,
  ListFilter,
  Search,
  Sparkles,
  Tag,
  X
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { LanguageMode, StoryIntentTag, StorySummary } from "../lib/stories";
import { syncDocumentMetadata } from "./documentMetadata";
import { localizedHref, readPreferredLanguage, savePreferredLanguage, syncDocumentLanguage } from "./languagePreference";
import { readReadingHistory, type ReadingHistoryItem } from "./readingHistory";
import { FloatingTopButton, SiteFooter, SiteNav, useSiteTheme } from "./SiteChrome";

type SourceFilter = "all" | "grimm" | "andersen" | "arabian";
type IntentFilter = "all" | StoryIntentTag;
type SortMode = "name" | "length";
type SortOrder = "asc" | "desc";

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

const sortTabs: Array<{ value: SortMode; zh: string; en: string }> = [
  { value: "name", zh: "标题", en: "Title" },
  { value: "length", zh: "篇幅", en: "Length" }
];

const STORIES_PER_BATCH = 24;

const recommendationSlugs = [
  "the_emperors_new_clothes",
  "snow-white",
  "the_little_match_girl",
  "the_ugly_duckling",
  "aschenputtel"
];

const priorityStorySlugs = [
  ...recommendationSlugs,
  "little_red_cap",
  "sleeping_beauty",
  "the_frog_king_or_iron_henry",
  "rapunzel",
  "the_princess_on_the_pea",
  "thumbelina",
  "the_tinder_box",
  "aladdin_and_the_wonderful_lamp",
  "the_story_of_ali_baba_and_the_forty_thieves"
];

const priorityStoryIndex = new Map(priorityStorySlugs.map((slug, index) => [slug, index]));

const pageMetadata = {
  zh: {
    title: "追风童话故事集",
    description: "格林、安徒生与一千零一夜的双语文本阅读站。"
  },
  en: {
    title: "Wind Fairy Tales",
    description: "A bilingual reading library for Grimm, Andersen, and Arabian Nights stories."
  }
};

function isSourceFilter(value: string | null): value is SourceFilter {
  return value === "all" || value === "grimm" || value === "andersen" || value === "arabian";
}

function isIntentFilter(value: string | null): value is IntentFilter {
  return intentTabs.some((tab) => tab.value === value);
}

function isSortMode(value: string | null): value is SortMode {
  return value === "name" || value === "length";
}

function isSortOrder(value: string | null): value is SortOrder {
  return value === "asc" || value === "desc";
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

function tagSearchValues(tags: StoryIntentTag[]) {
  return tags.flatMap((tag) => {
    const label = intentTabs.find((tab) => tab.value === tag);
    return [tag, label?.zh, label?.en];
  });
}

function storySearchValues(story: StorySummary) {
  return [
    story.title.en,
    story.title.zh,
    story.sourceLabel,
    sourceName(story, "zh"),
    sourceName(story, "en"),
    story.slug.replace(/[-_]/g, " "),
    ...tagSearchValues(story.tags),
    String(story.wordCount),
    String(story.zhCharCount)
  ].filter((value): value is string => Boolean(value));
}

function compareStoryTitles(a: StorySummary, b: StorySummary, language: LanguageMode) {
  return storyTitle(a, language).localeCompare(storyTitle(b, language), language === "zh" ? "zh-CN" : "en-US", {
    numeric: true,
    sensitivity: "base"
  });
}

function storyPriority(story: StorySummary) {
  return priorityStoryIndex.get(story.slug) ?? Number.MAX_SAFE_INTEGER;
}

function sortOrderLabel(sortMode: SortMode, sortOrder: SortOrder, language: LanguageMode) {
  if (language === "zh") {
    if (sortMode === "length") {
      return sortOrder === "asc" ? "由短到长" : "由长到短";
    }

    return sortOrder === "asc" ? "A 到 Z" : "Z 到 A";
  }

  if (sortMode === "length") {
    return sortOrder === "asc" ? "Shortest first" : "Longest first";
  }

  return sortOrder === "asc" ? "A to Z" : "Z to A";
}

export function HomeCatalog({ stories, stats }: HomeCatalogProps) {
  const [source, setSource] = useState<SourceFilter>("all");
  const [activeIntent, setActiveIntent] = useState<IntentFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("name");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [language, setLanguage] = useState<LanguageMode>("zh");
  const [query, setQuery] = useState("");
  const [recentItems, setRecentItems] = useState<ReadingHistoryItem[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [visibleCount, setVisibleCount] = useState(STORIES_PER_BATCH);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const { nightMode, toggleTheme } = useSiteTheme();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preferredLanguage = readPreferredLanguage();
    const sourceParam = params.get("source");
    const tagParam = params.get("tag");
    const sortParam = params.get("sort");
    const orderParam = params.get("order");

    if (preferredLanguage) {
      setLanguage(preferredLanguage);
    }

    if (isSourceFilter(sourceParam)) {
      setSource(sourceParam);
    }

    if (isIntentFilter(tagParam)) {
      setActiveIntent(tagParam);
    }

    if (isSortMode(sortParam)) {
      setSortMode(sortParam);
    }

    if (isSortOrder(orderParam)) {
      setSortOrder(orderParam);
    }

    setQuery(params.get("q") ?? "");
    setRecentItems(readReadingHistory());
    setIsReady(true);
  }, []);

  useEffect(() => {
    syncDocumentLanguage(language);
    syncDocumentMetadata(pageMetadata[language]);
  }, [language]);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const params = new URLSearchParams();
    params.set("lang", language);
    params.set("sort", sortMode);
    params.set("order", sortOrder);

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
  }, [activeIntent, isReady, language, query, sortMode, sortOrder, source]);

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
    tag: activeIntent !== "all" ? activeIntent : undefined,
    sort: sortMode,
    order: sortOrder
  };

  const recommendedStories = useMemo(
    () =>
      recommendationSlugs
        .map((slug) => stories.find((story) => story.slug === slug))
        .filter((story): story is StorySummary => Boolean(story))
        .slice(0, 5),
    [stories]
  );

  const filteredStories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const direction = sortOrder === "asc" ? 1 : -1;
    const filtered = stories.filter((story) => {
      if (source !== "all" && story.source !== source) {
        return false;
      }

      if (activeIntent !== "all" && !story.tags.includes(activeIntent)) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return storySearchValues(story).some((value) => value.toLowerCase().includes(normalizedQuery));
    });

    return [...filtered].sort((a, b) => {
      const titleCompare = compareStoryTitles(a, b, language);

      if (sortMode === "name" && sortOrder === "asc") {
        const priorityCompare = storyPriority(a) - storyPriority(b);
        if (priorityCompare !== 0) {
          return priorityCompare;
        }
      }

      if (sortMode === "name") {
        return titleCompare * direction || a.id.localeCompare(b.id);
      }

      const aLength = language === "zh" ? a.zhCharCount : a.wordCount;
      const bLength = language === "zh" ? b.zhCharCount : b.wordCount;
      const lengthCompare = aLength - bLength;

      if (lengthCompare !== 0) {
        return lengthCompare * direction;
      }

      return titleCompare || a.id.localeCompare(b.id);
    });
  }, [activeIntent, language, query, sortMode, sortOrder, source, stories]);

  useEffect(() => {
    setVisibleCount(STORIES_PER_BATCH);
  }, [activeIntent, language, query, sortMode, sortOrder, source]);

  const visibleStories = useMemo(() => filteredStories.slice(0, visibleCount), [filteredStories, visibleCount]);
  const hasMoreStories = visibleStories.length < filteredStories.length;

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMoreStories) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((count) => Math.min(count + STORIES_PER_BATCH, filteredStories.length));
        }
      },
      { rootMargin: "480px 0px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [filteredStories.length, hasMoreStories]);

  const SortDirectionIcon =
    sortMode === "name"
      ? sortOrder === "asc"
        ? ArrowUpAZ
        : ArrowDownAZ
      : sortOrder === "asc"
        ? ArrowUpNarrowWide
        : ArrowDownNarrowWide;

  const searchBox = (
    <div className="search-field">
      <Search aria-hidden="true" size={18} />
      <input
        aria-label={language === "zh" ? "搜索故事" : "Search stories"}
        placeholder={language === "zh" ? "搜索标题、来源或主题" : "Search titles, sources, or moods"}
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

      <section className="toolbar" aria-label={language === "zh" ? "目录筛选" : "Catalog controls"}>
        <div className="toolbar-search">{searchBox}</div>

        <div className="segmented-control" aria-label={language === "zh" ? "故事来源筛选" : "Source filter"}>
          {sourceTabs.map((tab) => (
            <button
              className={source === tab.value ? "is-active" : ""}
              key={tab.value}
              onClick={() => setSource(tab.value)}
              aria-pressed={source === tab.value}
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
              aria-pressed={activeIntent === tab.value}
              type="button"
            >
              <Tag aria-hidden="true" size={15} />
              {language === "zh" ? tab.zh : tab.en}
            </button>
          ))}
        </div>

      </section>

      <section className="result-header" aria-live="polite">
        <span className="result-count">
          <BookHeart aria-hidden="true" size={16} />
          {filteredStories.length.toLocaleString()} {language === "zh" ? "篇故事" : "stories"}
        </span>
        <div className="sort-shelf" aria-label={language === "zh" ? "故事排序" : "Story sorting"}>
          <span className="sort-shelf__label">
            <ListFilter aria-hidden="true" size={15} />
            {language === "zh" ? "排序" : "Sort by"}
          </span>
          <div className="sort-shelf__modes">
            {sortTabs.map((tab) => (
              <button
                className={sortMode === tab.value ? "is-active" : ""}
                key={tab.value}
                onClick={() => setSortMode(tab.value)}
                aria-pressed={sortMode === tab.value}
                type="button"
              >
                {language === "zh" ? tab.zh : tab.en}
              </button>
            ))}
          </div>
          <button
            aria-label={language === "zh" ? `切换排序方向，当前${sortOrderLabel(sortMode, sortOrder, language)}` : `Change sort direction, currently ${sortOrderLabel(sortMode, sortOrder, language)}`}
            className="sort-order-button"
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
            type="button"
          >
            <SortDirectionIcon aria-hidden="true" size={15} />
            {sortOrderLabel(sortMode, sortOrder, language)}
          </button>
          <span className="sort-shelf__hint">
            {language === "zh"
              ? `当前按${sortMode === "name" ? "标题" : "篇幅"}${sortOrder === "asc" ? "升序" : "降序"}排列`
              : `Now sorting by ${sortMode === "name" ? "title" : "length"}, ${sortOrder === "asc" ? "ascending" : "descending"}`}
          </span>
          <label className="sort-select-label">
            <span>{language === "zh" ? "排序方式" : "Sort stories"}</span>
            <select
              className="sort-select"
              onChange={(event) => {
                const [nextMode, nextOrder] = event.target.value.split("-") as [SortMode, SortOrder];
                setSortMode(nextMode);
                setSortOrder(nextOrder);
              }}
              value={`${sortMode}-${sortOrder}`}
            >
              <option value="name-asc">{language === "zh" ? "标题：A 到 Z" : "Title: A to Z"}</option>
              <option value="name-desc">{language === "zh" ? "标题：Z 到 A" : "Title: Z to A"}</option>
              <option value="length-asc">{language === "zh" ? "篇幅：由短到长" : "Length: shortest first"}</option>
              <option value="length-desc">{language === "zh" ? "篇幅：由长到短" : "Length: longest first"}</option>
            </select>
          </label>
        </div>
      </section>

      {filteredStories.length ? (
        <section className="story-grid" aria-label="Story list">
          {visibleStories.map((story) => (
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
          {hasMoreStories ? (
            <div className="story-grid__load-more" ref={loadMoreRef} aria-live="polite">
              <span className="story-grid__spinner" aria-hidden="true" />
              {language === "zh"
                ? `正在加载更多故事（已显示 ${visibleStories.length}/${filteredStories.length}）`
                : `Loading more stories (${visibleStories.length}/${filteredStories.length} shown)`}
            </div>
          ) : null}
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

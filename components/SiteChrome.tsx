/**
 * Shared site chrome with navigation, theme switching, footer links, and scroll controls.
 *
 * @author Lehman+AI
 * @site https://www.lehman.top
 * @since 2026/06/16 13:42
 */

"use client";

import Link from "next/link";
import { ArrowUp, BookHeart, Moon, Sparkles, Sun, WandSparkles } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import type { LanguageMode } from "../lib/stories";
import { readStorageItem, writeStorageItem } from "./safeStorage";

const THEME_STORAGE_KEY = "wind-fairy-tales-theme";
const ICP_RECORD = process.env.NEXT_PUBLIC_ICP_RECORD?.trim();
const ICP_RECORD_URL = process.env.NEXT_PUBLIC_ICP_RECORD_URL?.trim() || "https://beian.miit.gov.cn/";
const PUBLIC_SECURITY_RECORD = (
  process.env.NEXT_PUBLIC_PUBLIC_SECURITY_RECORD ?? process.env.NEXT_PUBLIC_POLICE_RECORD
)?.trim();
const PUBLIC_SECURITY_RECORD_CODE =
  process.env.NEXT_PUBLIC_PUBLIC_SECURITY_RECORD_CODE?.trim() || PUBLIC_SECURITY_RECORD?.replace(/\D/g, "") || "";
const PUBLIC_SECURITY_RECORD_URL =
  process.env.NEXT_PUBLIC_PUBLIC_SECURITY_RECORD_URL?.trim() ||
  (PUBLIC_SECURITY_RECORD_CODE
    ? `https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=${PUBLIC_SECURITY_RECORD_CODE}`
    : "https://www.beian.gov.cn/");

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden="true" fill="currentColor" height={size} viewBox="0 0 24 24" width={size}>
      <path d="M12 2C6.477 2 2 6.584 2 12.223c0 4.515 2.865 8.342 6.839 9.694.5.095.683-.222.683-.492 0-.243-.01-1.052-.014-1.91-2.782.618-3.369-1.37-3.369-1.37-.454-1.178-1.11-1.492-1.11-1.492-.908-.637.069-.624.069-.624 1.004.072 1.532 1.055 1.532 1.055.892 1.563 2.341 1.111 2.91.85.091-.661.35-1.111.636-1.367-2.22-.258-4.555-1.138-4.555-5.067 0-1.119.39-2.034 1.029-2.751-.103-.259-.447-1.3.098-2.71 0 0 .84-.275 2.75 1.05A9.35 9.35 0 0 1 12 7.06c.85.004 1.705.117 2.504.344 1.909-1.325 2.747-1.05 2.747-1.05.547 1.41.203 2.451.1 2.71.64.717 1.028 1.632 1.028 2.751 0 3.939-2.339 4.806-4.566 5.059.359.317.679.943.679 1.901 0 1.372-.012 2.478-.012 2.815 0 .273.18.593.688.491C19.138 20.561 22 16.735 22 12.223 22 6.584 17.523 2 12 2Z" />
    </svg>
  );
}

type SiteNavProps = {
  homeHref: string;
  language: LanguageMode;
  nightMode: boolean;
  onHomeClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  onLanguageChange: (language: LanguageMode) => void;
  onThemeToggle: () => void;
};

function applySiteTheme(nightMode: boolean) {
  document.documentElement.classList.toggle("page--night", nightMode);
  document.documentElement.style.colorScheme = nightMode ? "dark" : "light";
}

export function useSiteTheme() {
  const [nightMode, setNightMode] = useState(false);

  useEffect(() => {
    const storedTheme = readStorageItem(THEME_STORAGE_KEY);
    const nextNightMode =
      storedTheme === "night" ||
      (storedTheme !== "day" && document.documentElement.classList.contains("page--night"));

    applySiteTheme(nextNightMode);
    setNightMode(nextNightMode);
  }, []);

  function toggleTheme() {
    const nextNightMode = !document.documentElement.classList.contains("page--night");
    applySiteTheme(nextNightMode);
    writeStorageItem(THEME_STORAGE_KEY, nextNightMode ? "night" : "day");
    setNightMode(nextNightMode);
  }

  return { nightMode, toggleTheme };
}

export function SiteNav({ homeHref, language, nightMode, onHomeClick, onLanguageChange, onThemeToggle }: SiteNavProps) {
  return (
    <nav className="site-nav" aria-label={language === "zh" ? "主导航" : "Primary navigation"}>
      <Link className="site-brand" href={homeHref} onClick={onHomeClick}>
        <img src="/brand/favicon.svg" alt="" />
        <span>{language === "zh" ? "追风童话故事集" : "Wind Fairy Tales"}</span>
      </Link>
      <div className="site-actions">
        <a
          aria-label={language === "zh" ? "在 GitHub 上查看源码" : "View source on GitHub"}
          className="site-github"
          href="https://github.com/Lehman1024/wind-fairy-tales"
          rel="noreferrer"
          target="_blank"
        >
          <GitHubIcon size={16} />
        </a>
        <button
          aria-label={language === "zh" ? (nightMode ? "切换日间模式" : "切换夜间模式") : nightMode ? "Switch to day mode" : "Switch to night mode"}
          className="theme-toggle"
          onClick={onThemeToggle}
          type="button"
        >
          <Moon aria-hidden="true" className="theme-toggle__night-icon" size={16} />
          <Sun aria-hidden="true" className="theme-toggle__day-icon" size={16} />
          <span className="theme-toggle__night-label">{language === "zh" ? "夜间" : "Night"}</span>
          <span className="theme-toggle__day-label">{language === "zh" ? "日间" : "Day"}</span>
        </button>
        <div className="language-switch" aria-label={language === "zh" ? "语言切换" : "Language switch"}>
          <button
            aria-label={language === "zh" ? "切换为中文" : "Switch to Chinese"}
            aria-pressed={language === "zh"}
            className={language === "zh" ? "is-active" : ""}
            onClick={() => onLanguageChange("zh")}
            type="button"
          >
            中
          </button>
          <button
            aria-label={language === "zh" ? "切换为英文" : "Switch to English"}
            aria-pressed={language === "en"}
            className={language === "en" ? "is-active" : ""}
            onClick={() => onLanguageChange("en")}
            type="button"
          >
            EN
          </button>
        </div>
      </div>
    </nav>
  );
}

export function FloatingTopButton({ language }: { language: LanguageMode }) {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const updateTopButton = () => setShowTopButton(window.scrollY > 640);

    updateTopButton();
    window.addEventListener("scroll", updateTopButton, { passive: true });

    return () => window.removeEventListener("scroll", updateTopButton);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      aria-label={language === "zh" ? "回到顶部" : "Back to top"}
      className={`top-button ${showTopButton ? "is-visible" : ""}`}
      onClick={scrollToTop}
      type="button"
    >
      <span className="top-button__mascot" aria-hidden="true" />
      <span>{language === "zh" ? "飞回顶部" : "Fly up"}</span>
      <ArrowUp aria-hidden="true" size={18} />
    </button>
  );
}

export function SiteFooter({ language }: { language: LanguageMode }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <div className="site-footer__brand-title">
          <BookHeart aria-hidden="true" size={20} />
          <strong>{language === "zh" ? "追风童话故事集" : "Wind Fairy Tales"}</strong>
        </div>
        <span>
          {language === "zh"
            ? "格林、安徒生与一千零一夜的双语文本阅读站。"
            : "A bilingual reading library for Grimm, Andersen, and Arabian Nights stories."}
        </span>
        <span className="site-footer__notice">
          {language === "zh"
            ? "声明：网站上的数据均来自于第三方，与本站无关。请注意甄别服务质量，避免上当受骗。"
            : "Notice: all data on this site comes from third parties and is not affiliated with this site. Please evaluate service quality carefully and avoid fraud."}
        </span>
      </div>
      <div className="site-footer__sources" aria-label={language === "zh" ? "数据来源" : "Data sources"}>
        <span>
          <WandSparkles aria-hidden="true" size={15} />
          {language === "zh" ? "故事从这里飞来" : "Where the stories flew from"}
        </span>
        <div className="site-footer__source-row">
          <strong>{language === "zh" ? "格林：" : "Grimm:"}</strong>
          <a href="https://www.grimmstories.com/zh/grimm_tonghua/list" rel="noreferrer" target="_blank">
            {language === "zh" ? "中文来源" : "Chinese source"}
          </a>
          <span aria-hidden="true">/</span>
          <a href="https://www.grimmstories.com/en/grimm_fairy-tales/list" rel="noreferrer" target="_blank">
            {language === "zh" ? "英文来源" : "English source"}
          </a>
        </div>
        <div className="site-footer__source-row">
          <strong>{language === "zh" ? "安徒生：" : "Andersen:"}</strong>
          <a href="https://www.yigushi.com/baby/antusheng/" rel="noreferrer" target="_blank">
            {language === "zh" ? "中文来源" : "Chinese source"}
          </a>
          <span aria-hidden="true">/</span>
          <a href="https://andersen.sdu.dk/vaerk/hersholt/index_e.html" rel="noreferrer" target="_blank">
            {language === "zh" ? "英文来源" : "English source"}
          </a>
        </div>
        <div className="site-footer__source-row">
          <strong>{language === "zh" ? "一千零一夜：" : "Arabian Nights:"}</strong>
          <a href="https://www.yigushi.com/baby/yiqianlingyiye/" rel="noreferrer" target="_blank">
            {language === "zh" ? "中文来源" : "Chinese source"}
          </a>
          <span aria-hidden="true">/</span>
          <a href="https://www.gutenberg.org/ebooks/128" rel="noreferrer" target="_blank">
            {language === "zh" ? "英文来源" : "English source"}
          </a>
        </div>
      </div>
      <div className="site-footer__links" aria-label={language === "zh" ? "友情链接" : "Friendly links"}>
        <span>
          <Sparkles aria-hidden="true" size={15} />
          {language === "zh" ? "顺风小路" : "Friendly paths"}
        </span>
        <a href="https://www.lehman.top/" rel="noreferrer" target="_blank">
          {language === "zh" ? "逐风者" : "Windseeker"}
        </a>
        <a href="https://www.windseeker.link/" rel="noreferrer" target="_blank">
          {language === "zh" ? "追风导航" : "Windseeker Links"}
        </a>
      </div>
      <div className="site-footer__legal" aria-label={language === "zh" ? "版权与备案信息" : "Copyright and filing information"}>
        <span className="site-footer__copyright">© {currentYear} Wind Fairy Tales</span>
        <div className="site-footer__records">
          {ICP_RECORD ? (
            <a className="site-footer__record-link" href={ICP_RECORD_URL} rel="noreferrer" target="_blank">
              {language === "zh" ? `ICP备案号：${ICP_RECORD}` : `ICP filing: ${ICP_RECORD}`}
            </a>
          ) : null}
          {PUBLIC_SECURITY_RECORD ? (
            <a className="site-footer__record-link" href={PUBLIC_SECURITY_RECORD_URL} rel="noreferrer" target="_blank">
              {language === "zh"
                ? `公安备案号：${PUBLIC_SECURITY_RECORD}`
                : `Public security filing: ${PUBLIC_SECURITY_RECORD}`}
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

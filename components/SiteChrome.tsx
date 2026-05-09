"use client";

import Link from "next/link";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import type { LanguageMode } from "../lib/stories";

const THEME_STORAGE_KEY = "wind-fairy-tales-theme";

type SiteNavProps = {
  homeHref: string;
  language: LanguageMode;
  nightMode: boolean;
  onHomeClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  onLanguageChange: (language: LanguageMode) => void;
  onThemeToggle: () => void;
};

export function useSiteTheme() {
  const [nightMode, setNightMode] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    setNightMode(storedTheme === "night");
  }, []);

  function toggleTheme() {
    setNightMode((value) => {
      const nextValue = !value;
      window.localStorage.setItem(THEME_STORAGE_KEY, nextValue ? "night" : "day");
      return nextValue;
    });
  }

  return { nightMode, toggleTheme };
}

export function SiteNav({ homeHref, language, nightMode, onHomeClick, onLanguageChange, onThemeToggle }: SiteNavProps) {
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <Link className="site-brand" href={homeHref} onClick={onHomeClick}>
        <img src="/brand/favicon.svg" alt="" />
        <span>{language === "zh" ? "追风童话故事集" : "Wind Fairy Tales"}</span>
      </Link>
      <div className="site-actions">
        <button
          aria-label={language === "zh" ? (nightMode ? "切换日间模式" : "切换夜间模式") : nightMode ? "Switch to day mode" : "Switch to night mode"}
          className={`theme-toggle ${nightMode ? "is-active" : ""}`}
          onClick={onThemeToggle}
          type="button"
        >
          {nightMode ? <Sun aria-hidden="true" size={16} /> : <Moon aria-hidden="true" size={16} />}
          <span>{language === "zh" ? (nightMode ? "日间" : "夜间") : nightMode ? "Day" : "Night"}</span>
        </button>
        <div className="language-switch" aria-label="Language switch">
          <button className={language === "zh" ? "is-active" : ""} onClick={() => onLanguageChange("zh")} type="button">
            中
          </button>
          <button className={language === "en" ? "is-active" : ""} onClick={() => onLanguageChange("en")} type="button">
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
      <span>{language === "zh" ? "顶部" : "Top"}</span>
      <ArrowUp aria-hidden="true" size={18} />
    </button>
  );
}

export function SiteFooter({ language }: { language: LanguageMode }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <strong>{language === "zh" ? "追风童话故事集" : "Wind Fairy Tales"}</strong>
        <span>
          {language === "zh"
            ? "格林、安徒生与一千零一夜的双语文本阅读站。"
            : "A bilingual reading library for Grimm, Andersen, and Arabian Nights stories."}
        </span>
      </div>
      <div className="site-footer__links" aria-label={language === "zh" ? "友情链接" : "Friendly links"}>
        <span>{language === "zh" ? "友情链接" : "Links"}</span>
        <a href="https://andersen.sdu.dk/vaerk/hersholt/index_e.html" rel="noreferrer" target="_blank">
          {language === "zh" ? "安徒生英文来源" : "Andersen English source"}
        </a>
        <a href="https://www.yigushi.com/baby/antusheng/" rel="noreferrer" target="_blank">
          {language === "zh" ? "安徒生中文来源" : "Andersen Chinese source"}
        </a>
        <a href="https://www.grimmstories.com/en/grimm_fairy-tales/list" rel="noreferrer" target="_blank">
          {language === "zh" ? "格林童话来源" : "Grimm source"}
        </a>
        <a href="https://www.gutenberg.org/ebooks/128" rel="noreferrer" target="_blank">
          {language === "zh" ? "一千零一夜英文来源" : "Arabian Nights English source"}
        </a>
        <a href="https://www.yigushi.com/baby/yiqianlingyiye/" rel="noreferrer" target="_blank">
          {language === "zh" ? "一千零一夜中文来源" : "Arabian Nights Chinese source"}
        </a>
        <a href="https://www.figma.com/community/website-templates" rel="noreferrer" target="_blank">
          Figma Templates
        </a>
      </div>
      <div className="site-footer__legal">
        <span>© {currentYear} Wind Fairy Tales</span>
        <span>{language === "zh" ? "ICP备案号：待补充" : "ICP filing: pending"}</span>
        <span>{language === "zh" ? "公安备案号：待补充" : "Public security filing: pending"}</span>
      </div>
    </footer>
  );
}

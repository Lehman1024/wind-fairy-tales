/**
 * Full-page and overlay loading states for catalog and story reading gates.
 *
 * @author Lehman+AI
 * @site https://www.lehman.top
 * @since 2026/08/21 14:50
 */

import { BookOpen } from "lucide-react";
import type { LanguageMode } from "../lib/stories";

type PageLoaderProps = {
  language?: LanguageMode;
  overlay?: boolean;
  transparent?: boolean;
  message?: string;
  detail?: string;
};

export function PageLoader({
  language = "zh",
  overlay = false,
  transparent = false,
  message,
  detail
}: PageLoaderProps) {
  const title = message ?? (language === "zh" ? "正在翻开故事书" : "Opening the storybook");
  const subtitle = detail ?? (language === "zh" ? "请稍候…" : "Just a moment…");

  return (
    <div
      className={`page-loader ${overlay ? "page-loader--overlay" : ""} ${transparent ? "page-loader--transparent" : ""}`}
      aria-busy="true"
      aria-live="polite"
    >
      <div className="page-loader__card">
        <span className="page-loader__mark" aria-hidden="true">
          <BookOpen size={24} />
        </span>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}

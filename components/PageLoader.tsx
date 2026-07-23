import { BookOpen } from "lucide-react";
import type { LanguageMode } from "../lib/stories";

type PageLoaderProps = {
  language?: LanguageMode;
  overlay?: boolean;
};

export function PageLoader({ language = "zh", overlay = false }: PageLoaderProps) {
  return (
    <div className={`page-loader ${overlay ? "page-loader--overlay" : ""}`} aria-busy="true" aria-live="polite">
      <div className="page-loader__card">
        <span className="page-loader__mark" aria-hidden="true">
          <BookOpen size={24} />
        </span>
        <strong>{language === "zh" ? "正在翻开故事书" : "Opening the storybook"}</strong>
        <span>{language === "zh" ? "请稍候…" : "Just a moment…"}</span>
      </div>
    </div>
  );
}

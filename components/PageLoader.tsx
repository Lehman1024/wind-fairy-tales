/**
 * Full-page route loading state for the fairy-tale library.
 *
 * @author Lehman+AI
 * @site https://www.lehman.top
 * @since 2026/08/21 14:50
 */

import { BookOpen } from "lucide-react";

export function PageLoader() {
  return (
    <div className="page-loader" aria-busy="true" aria-live="polite">
      <div className="page-loader__card">
        <span className="page-loader__mark" aria-hidden="true">
          <BookOpen size={24} />
        </span>
        <strong>正在翻开故事书</strong>
        <span>请稍候…</span>
      </div>
    </div>
  );
}

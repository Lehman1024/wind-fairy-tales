/**
 * Client-side document metadata helpers for language-aware page chrome.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/16 13:42
 */

type DocumentMetadata = {
  title: string;
  description: string;
};

let metadataSyncToken = 0;

export function syncDocumentMetadata({ title, description }: DocumentMetadata) {
  if (typeof document === "undefined") {
    return;
  }

  const syncToken = (metadataSyncToken += 1);
  const applyMetadata = () => {
    if (syncToken !== metadataSyncToken) {
      return;
    }

    let titleElement = document.head.querySelector("title");
    if (!titleElement) {
      titleElement = document.createElement("title");
      document.head.append(titleElement);
    }

    titleElement.textContent = title;
    document.title = title;

    let descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement("meta");
      descriptionMeta.name = "description";
      document.head.append(descriptionMeta);
    }

    descriptionMeta.content = description;
  };

  applyMetadata();
  window.requestAnimationFrame(applyMetadata);

  for (const delay of [0, 80, 240, 720, 1400]) {
    window.setTimeout(applyMetadata, delay);
  }
}

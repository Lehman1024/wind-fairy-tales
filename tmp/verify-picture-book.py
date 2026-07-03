# =========================================================
# Verifies a generated picture-book story page in production mode.
#
# @author Lehman+AI
# @blog https://www.lehman.top
# @since 2026/06/22 17:48
# =========================================================

from pathlib import Path
import argparse
import re

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
BASE_URL = "http://127.0.0.1:3001"


def parse_markdown_body(path: Path) -> str:
    raw = path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    if raw.startswith("---\n"):
        end = raw.find("\n---", 4)
        if end != -1:
            raw = raw[end + 4 :]
    return "\n\n".join(part.strip() for part in re.split(r"\n+", raw.strip()) if part.strip())


def normalize_for_language(value: str, language: str) -> str:
    if language == "zh":
        return re.sub(r"\s+", "", value)
    return re.sub(r"\s+", " ", value).strip()


def source_file(source: str, slug: str, language: str) -> Path:
    if language == "zh":
        return ROOT / "content" / "translations" / "zh" / source / f"{slug}.md"
    return ROOT / "content" / "source" / source / f"{slug}.md"


def wait_for_images(page) -> list[dict]:
    images = page.locator(".picture-book-scene__art img")
    for index in range(images.count()):
        images.nth(index).scroll_into_view_if_needed()
        page.wait_for_timeout(120)

    return page.eval_on_selector_all(
        ".picture-book-scene__art img",
        """(images) => images.map((image) => ({
            src: image.getAttribute("src"),
            complete: image.complete,
            width: image.naturalWidth,
            height: image.naturalHeight
        }))"""
    )


def verify_page(page, source: str, slug: str, scene_count: int, language: str, viewport_name: str) -> None:
    page.goto(f"{BASE_URL}/stories/{source}/{slug}?lang={language}", wait_until="networkidle")
    page.wait_for_selector(".picture-book-scene")

    rendered_scene_count = page.locator(".picture-book-scene").count()
    if rendered_scene_count != scene_count:
        raise AssertionError(f"{language} {viewport_name}: expected {scene_count} scenes, found {rendered_scene_count}")

    image_states = wait_for_images(page)
    broken_images = [state for state in image_states if not state["complete"] or state["width"] <= 0 or state["height"] <= 0]
    if len(image_states) != scene_count or broken_images:
        raise AssertionError(f"{language} {viewport_name}: image load failure {broken_images}")

    rendered_text = "\n\n".join(page.locator(".picture-book-scene__text p").all_inner_texts())
    expected_text = parse_markdown_body(source_file(source, slug, language))
    rendered_normalized = normalize_for_language(rendered_text, language)
    expected_normalized = normalize_for_language(expected_text, language)
    if rendered_normalized != expected_normalized:
        mismatch_index = next(
            (
                index
                for index, (rendered_char, expected_char) in enumerate(zip(rendered_normalized, expected_normalized))
                if rendered_char != expected_char
            ),
            min(len(rendered_normalized), len(expected_normalized)),
        )
        raise AssertionError(
            f"{language} {viewport_name}: rendered text does not reconstruct source "
            f"({len(rendered_normalized)} vs {len(expected_normalized)}) at {mismatch_index}; "
            f"rendered={rendered_normalized[mismatch_index:mismatch_index + 80]!r}; "
            f"expected={expected_normalized[mismatch_index:mismatch_index + 80]!r}"
        )

    overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
    if overflow > 2:
        raise AssertionError(f"{language} {viewport_name}: horizontal overflow {overflow}px")

    print(f"{slug} {language} {viewport_name}: {scene_count} scenes, images loaded, full text reconstructed, no overflow")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", required=True)
    parser.add_argument("--slug", required=True)
    parser.add_argument("--scenes", required=True, type=int)
    args = parser.parse_args()

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            for viewport_name, viewport in {
                "desktop": {"width": 1365, "height": 900},
                "mobile": {"width": 390, "height": 844},
            }.items():
                page = browser.new_page(viewport=viewport)
                for language in ("zh", "en"):
                    verify_page(page, args.source, args.slug, args.scenes, language, viewport_name)
                page.close()
        finally:
            browser.close()


if __name__ == "__main__":
    main()

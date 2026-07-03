# =========================================================
# Inspects a generated picture-book story page during production verification.
#
# @author Lehman+AI
# @blog https://www.lehman.top
# @since 2026/06/22 18:09
# =========================================================

from playwright.sync_api import sync_playwright


BASE_URL = "http://127.0.0.1:3001"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1365, "height": 900})
    messages: list[str] = []
    page.on("console", lambda message: messages.append(f"{message.type}: {message.text}"))
    response = page.goto(f"{BASE_URL}/stories/grimm/the_good_bargain?lang=zh", wait_until="networkidle")

    print("status", response.status if response else None)
    print("url", page.url)
    print("title", page.title())
    print("picture scenes", page.locator(".picture-book-scene").count())
    print("picture shell", page.locator(".picture-book-shell").count())
    print("reader paragraphs", page.locator(".reader p").count())
    print("main classes", page.locator("main").get_attribute("class") if page.locator("main").count() else "NO MAIN")
    print("hero", page.locator(".story-title-block").inner_text(timeout=3000) if page.locator(".story-title-block").count() else "NO HERO")
    print("body", page.locator("body").inner_text(timeout=3000)[:1600])
    print("console", "\n".join(messages[-30:]))

    browser.close()

import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class WindowsPage extends BasePage {
  constructor(page: Page) {
    super(page, "/windows");
  }
  get clickHereLink(): Locator {
    return this.page.getByRole("link", { name: "Click Here" });
  }
  get title(): Locator {
    return this.page.locator("h3");
  }

  async openNewWindow(): Promise<Page> {
    const popupPromise = this.page.waitForEvent("popup"); // 1. start waiting (no await yet)
    await this.clickHereLink.click(); // 2. click opens the new tab
    const newPage = await popupPromise; // 3. get the new tab
    await newPage.waitForLoadState();
    return newPage;
  }
}

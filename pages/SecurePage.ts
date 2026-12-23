import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SecurePage extends BasePage {
  constructor(page: Page) {
    super(page, "/secure");
  }
  get logoutBtn(): Locator {
    return this.page.getByRole("link", { name: "Logout" });
  }
  async logout(): Promise<void> {
    await this.logoutBtn.click();
  }
}

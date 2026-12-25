import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DynamicLoadingPage extends BasePage {
  constructor(page: Page, example: 1 | 2) {
    super(page, `\/dynamic_loading/${example}`);
  }
  get startBtn(): Locator {
    return this.page.getByRole("button", { name: "Start" });
  }
  get loading(): Locator {
    return this.page.locator("#loading");
  }
  get finishText(): Locator {
    return this.page.locator("#finish");
  }
  async start(): Promise<void> {
    await this.startBtn.click();
  }
}

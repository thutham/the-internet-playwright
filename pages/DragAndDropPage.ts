import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DragAndDropPage extends BasePage {
  constructor(page: Page) {
    super(page, "/drag_and_drop");
  }
  // Left box (used for dragging)
  get columnA(): Locator {
    return this.page.locator("#column-a");
  }
  // Title inside the left box: "A" at first, "B" after the swap
  get columnAHeader(): Locator {
    return this.page.locator("#column-a > header");
  }
  get columnB(): Locator {
    return this.page.locator("#column-b");
  }
  get columnBHeader(): Locator {
    return this.page.locator("#column-b > header");
  }
  async dragAToB(): Promise<void> {
    await this.columnA.dragTo(this.columnB);
  }
}

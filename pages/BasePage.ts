import type { Locator, Page } from "@playwright/test";

/**
 * Base class for all page objects.
 * Holds what every page shares: the open() method
 * and the header (shopping cart, menu).
 */
export class BasePage {
  constructor(
    protected readonly page: Page,
    protected readonly path: string,
  ) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  get flashMessage(): Locator {
    return this.page.locator("#flash");
  }
}

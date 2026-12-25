import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class TablesPage extends BasePage {
  constructor(page: Page) {
    super(page, "/tables");
  }
  get table(): Locator {
    return this.page.locator("#table1");
  }
  get rows(): Locator {
    return this.table.locator("tbody tr"); // data rows only, no header
  }
  // columnIndex counts from 1 (CSS nth-child)
  async getColumnTexts(columnIndex: number): Promise<string[]> {
    return this.rows.locator(`td:nth-child(${columnIndex})`).allInnerTexts();
  }
  async getDueAmounts(): Promise<number[]> {
    const texts = await this.getColumnTexts(4);
    return texts.map((text) => Number(text.replace("$", "")));
  }
  rowByEmail(email: string): Locator {
    return this.rows.filter({ hasText: email });
  }
  async sortBy(columnName: string): Promise<void> {
    await this.table
      .locator("thead th")
      .filter({ hasText: columnName })
      .click();
  }
}

import type { Page, Download } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DownloadPage extends BasePage {
  constructor(page: Page) {
    super(page, "/download");
  }
  async download(fileName: string): Promise<Download> {
    const downloadPromise = this.page.waitForEvent("download"); // 1. start waiting
    await this.page
      .getByRole("link", { name: fileName, exact: true })
      .first() // many people upload files with the same name on this public site
      .click(); // 2. click
    return downloadPromise; // 3. the download
  }
}

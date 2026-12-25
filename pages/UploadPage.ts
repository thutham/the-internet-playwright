import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class UploadPage extends BasePage {
  constructor(page: Page) {
    super(page, "/upload");
  }
  get uploadBtn(): Locator {
    return this.page.getByRole("button", { name: "Upload" });
  }
  get heading(): Locator {
    return this.page.locator("h3");
  }
  get uploadedFileName(): Locator {
    return this.page.locator("#uploaded-files");
  }
  async upload(filePath: string): Promise<void> {
    await this.page.locator("#file-upload").setInputFiles(filePath);
    await this.uploadBtn.click();
  }
  // async uploadedFiles(): Promise<string> {
  //   return (await this.uploadedFileName.innerText()).trim();
  // }
}

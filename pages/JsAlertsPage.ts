import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class JsAlertsPage extends BasePage {
  constructor(page: Page) {
    super(page, "/javascript_alerts");
  }
  get alertBtn(): Locator {
    return this.page.getByRole("button", { name: "Click for JS Alert" });
  }
  get confirmBtn(): Locator {
    return this.page.getByRole("button", { name: "Click for JS Confirm" });
  }
  get promptBtn(): Locator {
    return this.page.getByRole("button", { name: "Click for JS Prompt" });
  }
  get result(): Locator {
    return this.page.locator("#result");
  }
  async openAlert() {
    await this.alertBtn.click();
  }
  // Shared steps: register the handler, click, return the popup text
  private async clickAndHandleDialog(
    button: Locator,
    accept: boolean,
    promptText?: string,
  ): Promise<string> {
    let message = "";
    this.page.once("dialog", async (dialog) => {
      message = dialog.message();
      if (accept) {
        await dialog.accept(promptText);
      } else {
        await dialog.dismiss();
      }
    });
    await button.click();
    return message;
  }

  async acceptAlert(): Promise<string> {
    return this.clickAndHandleDialog(this.alertBtn, true);
  }
  async confirmAlert(): Promise<string> {
    return this.clickAndHandleDialog(this.confirmBtn, true);
  }
  async cancelAlert(): Promise<string> {
    return this.clickAndHandleDialog(this.confirmBtn, false);
  }
  async answerPrompt(enterValue: string): Promise<string> {
    return this.clickAndHandleDialog(this.promptBtn, true, `${enterValue}`);
  }
  async cancelPrompt(): Promise<string> {
    return this.clickAndHandleDialog(this.promptBtn, false);
  }
}

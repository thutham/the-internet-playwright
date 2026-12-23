import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page, "/login");
  }
  get usernameInput(): Locator {
    return this.page.getByRole("textbox", { name: "Username" });
  }
  get passwordInput(): Locator {
    return this.page.getByLabel("Password");
  }
  get loginBtn(): Locator {
    return this.page.getByRole("button", { name: "Login" });
  }
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }
}

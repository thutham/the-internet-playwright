import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { SecurePage } from "../pages/SecurePage";
import { JsAlertsPage } from "../pages/JsAlertsPage";

type Pages = {
  loginPage: LoginPage;
  securePage: SecurePage;
  jsAlertsPage: JsAlertsPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  securePage: async ({ page }, use) => {
    await use(new SecurePage(page));
  },
  jsAlertsPage: async ({ page }, use) => {
    await use(new JsAlertsPage(page));
  },
});

export { expect };

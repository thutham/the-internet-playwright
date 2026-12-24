import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { SecurePage } from "../pages/SecurePage";
import { JsAlertsPage } from "../pages/JsAlertsPage";
import { NestedFramesPage } from "../pages/NestedFramesPage";
import { WindowsPage } from "../pages/WindowsPage";

type Pages = {
  loginPage: LoginPage;
  securePage: SecurePage;
  jsAlertsPage: JsAlertsPage;
  nestedFramesPage: NestedFramesPage;
  windowsPage: WindowsPage;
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
  nestedFramesPage: async ({ page }, use) => {
    await use(new NestedFramesPage(page));
  },
  windowsPage: async ({ page }, use) => {
    await use(new WindowsPage(page));
  },
});

export { expect };

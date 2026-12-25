import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { SecurePage } from "../pages/SecurePage";
import { JsAlertsPage } from "../pages/JsAlertsPage";
import { NestedFramesPage } from "../pages/NestedFramesPage";
import { WindowsPage } from "../pages/WindowsPage";
import { UploadPage } from "../pages/UploadPage";
import { DownloadPage } from "../pages/DownloadPage";
import { DragAndDropPage } from "../pages/DragAndDropPage";
import { TablesPage } from "../pages/TablesPage";

type Pages = {
  loginPage: LoginPage;
  securePage: SecurePage;
  jsAlertsPage: JsAlertsPage;
  nestedFramesPage: NestedFramesPage;
  windowsPage: WindowsPage;
  uploadPage: UploadPage;
  downloadPage: DownloadPage;
  dragAndDropPage: DragAndDropPage;
  tablesPage: TablesPage;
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
  uploadPage: async ({ page }, use) => {
    await use(new UploadPage(page));
  },
  downloadPage: async ({ page }, use) => {
    await use(new DownloadPage(page));
  },
  dragAndDropPage: async ({ page }, use) => {
    await use(new DragAndDropPage(page));
  },
  tablesPage: async ({ page }, use) => {
    await use(new TablesPage(page));
  },
});

export { expect };

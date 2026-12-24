import { test, expect } from "../fixtures/pages";

test.describe("Multiple windows", () => {
  test.beforeEach(async ({ windowsPage }) => {
    await windowsPage.open();
  });

  test("should open the new window in a new tab", async ({ windowsPage }) => {
    const newPage = await windowsPage.openNewWindow();

    await expect(newPage).toHaveURL(/windows\/new/);
    await expect(newPage.locator("h3")).toHaveText("New Window");
  });

  test("should keep the original tab open", async ({ windowsPage }) => {
    await windowsPage.openNewWindow();

    await expect(windowsPage.title).toHaveText("Opening a new window");
  });
});

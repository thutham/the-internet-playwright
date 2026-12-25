import { test, expect } from "../fixtures/pages";
import { DynamicLoadingPage } from "../pages/DynamicLoadingPage";

test.describe("Dynamic Loading", () => {
  const examples = [
    { example: 1, title: "hidden element" },
    { example: 2, title: "element rendered" },
  ] as const;
  for (const e of examples) {
    test(`should show the ${e.title} after loading`, async ({ page }) => {
      const dynamicLoadingPage = new DynamicLoadingPage(page, e.example);
      await dynamicLoadingPage.open();
      await dynamicLoadingPage.start();

      await expect(dynamicLoadingPage.loading).toBeHidden({ timeout: 10_000 });
      await expect(dynamicLoadingPage.finishText).toHaveText("Hello World!");
    });
  }
});

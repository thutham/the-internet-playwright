import { test, expect } from "../fixtures/pages";

test.describe("Nested frames", () => {
  const frames = [
    { name: "left", text: "LEFT" },
    { name: "middle", text: "MIDDLE" },
    { name: "right", text: "RIGHT" },
    { name: "bottom", text: "BOTTOM" },
  ] as const;

  for (const f of frames) {
    test(`should show ${f.text} in the ${f.name} frame`, async ({
      nestedFramesPage,
    }) => {
      await nestedFramesPage.open();
      expect(await nestedFramesPage.getFrameText(f.name)).toBe(f.text);
    });
  }
});

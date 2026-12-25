import { test, expect } from "../fixtures/pages";
import { readFileSync } from "node:fs";

test.describe("upload file", () => {
  test.beforeEach(async ({ uploadPage }) => {
    await uploadPage.open();
  });
  test("should upload successfully", async ({ uploadPage }) => {
    const fileStore = "test-data/files/sample.txt";
    await uploadPage.upload(fileStore);
    await expect(uploadPage.heading).toHaveText("File Uploaded!");
  });
  test("should download successfully", async ({ uploadPage, downloadPage }) => {
    const fileName = "sample.txt";
    const fileStore = `test-data/files/${fileName}`;
    await uploadPage.upload(fileStore);
    await expect(uploadPage.heading).toHaveText("File Uploaded!");

    await downloadPage.open();
    const download = await downloadPage.download(fileName);
    expect(download.suggestedFilename()).toBe(fileName);

    const savedPath = `test-results/downloads/${fileName}`;
    await download.saveAs(savedPath);
    const downloaded = readFileSync(
      `test-results/downloads/${fileName}`,
      "utf-8",
    );
    const original = readFileSync(`test-data/files/${fileName}`, "utf-8");
    expect(downloaded).toBe(original);
  });
});

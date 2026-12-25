import { test, expect } from "../fixtures/pages";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

test.describe("upload file", () => {
  test.beforeEach(async ({ uploadPage }) => {
    await uploadPage.open();
  });
  test("should upload successfully", async ({ uploadPage }) => {
    const fileStore = "test-data/files/sample.txt";
    await uploadPage.upload(fileStore);
    await expect(uploadPage.heading).toHaveText("File Uploaded!");
    await expect(uploadPage.uploadedFileName).toHaveText("sample.txt");
  });
  test("should download the uploaded file", async ({
    uploadPage,
    downloadPage,
  }) => {
    // 1. Create a file with a unique name and content for THIS run
    const fileName = `sample-${Date.now()}.txt`;
    const content = `Uploaded by the-internet-playwright at ${new Date().toISOString()}`;
    mkdirSync("test-results/uploads", { recursive: true });
    const uploadPath = `test-results/uploads/${fileName}`;
    writeFileSync(uploadPath, content);

    // 2. Upload it
    await uploadPage.upload(uploadPath);
    await expect(uploadPage.heading).toHaveText("File Uploaded!");

    // 3. Download it back by its unique name
    await downloadPage.open();
    const download = await downloadPage.download(fileName);
    expect(download.suggestedFilename()).toBe(fileName);

    // 4. Save it and compare the content
    const savedPath = `test-results/downloads/${fileName}`;
    await download.saveAs(savedPath);
    expect(readFileSync(savedPath, "utf-8")).toBe(content);
  });
});

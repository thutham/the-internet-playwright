import { test, expect } from "../fixtures/pages";

test.describe("Drag and Drop", () => {
  test("should drag and drop successfully from A to B", async ({
    dragAndDropPage,
  }) => {
    await dragAndDropPage.open();
    await dragAndDropPage.dragAToB();
    await expect(dragAndDropPage.columnAHeader).toHaveText("B");
    await expect(dragAndDropPage.columnBHeader).toHaveText("A");
  });
  test("should drag and drop successfully 2 times", async ({
    dragAndDropPage,
  }) => {
    await dragAndDropPage.open();
    await dragAndDropPage.dragAToB();
    await expect(dragAndDropPage.columnAHeader).toHaveText("B");
    await expect(dragAndDropPage.columnBHeader).toHaveText("A");
    await dragAndDropPage.dragAToB();
    await expect(dragAndDropPage.columnAHeader).toHaveText("A");
    await expect(dragAndDropPage.columnBHeader).toHaveText("B");
  });
});

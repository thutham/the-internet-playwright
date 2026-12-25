import { test, expect } from "../fixtures/pages";
import { DragAndDropPage } from "../pages/DragAndDropPage";

test.describe("Drag and Drop", () => {
  test("should drag and drop successfully from A to B", async ({
    dragAndDropPage,
  }) => {
    await dragAndDropPage.open();
    await dragAndDropPage.dragAToB();
    await expect(dragAndDropPage.columnAHeader).toContainText("B");
    await expect(dragAndDropPage.columnBHeader).toContainText("A");
  });
  test("should drag and drop successfully 2 times", async ({
    dragAndDropPage,
  }) => {
    await dragAndDropPage.open();
    await dragAndDropPage.dragAToB();
    await expect(dragAndDropPage.columnAHeader).toContainText("B");
    await expect(dragAndDropPage.columnBHeader).toContainText("A");
    await dragAndDropPage.dragAToB();
    await expect(dragAndDropPage.columnAHeader).toContainText("A");
    await expect(dragAndDropPage.columnBHeader).toContainText("B");
  });
});

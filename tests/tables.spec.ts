import { test, expect } from "../fixtures/pages";
import { TablesPage } from "../pages/TablesPage";

test.describe("Tables", () => {
  test.beforeEach(async ({ tablesPage }) => {
    await tablesPage.open();
  });
  test("should include 4 rows", async ({ tablesPage }) => {
    expect(tablesPage.rows).toHaveCount(4);
  });
  const testData = {
    email: "jdoe@hotmail.com",
    firstName: "Jason",
    due: "$100.00",
  };
  test("should filter by email successfully", async ({ tablesPage }) => {
    const row = tablesPage.rowByEmail(testData.email);
    const firstName = row.locator("td:nth-child(2)");
    const due = row.locator("td:nth-child(4)");
    expect(firstName).toHaveText(testData.firstName);
    expect(due).toHaveText(testData.due);
  });

  test("shoud sort by Last Name successfully", async ({ tablesPage }) => {
    await tablesPage.sortBy("Last Name");
    const actual = await tablesPage.getColumnTexts(1);
    const expected = [...actual].sort();

    expect(actual).toEqual(expected);
  });
  test("shoud sort by Due successfully", async ({ tablesPage }) => {
    await tablesPage.sortBy("Due");
    const actualDue = await tablesPage.getDueAmounts();
    const expected = [...actualDue].sort((a, b) => a - b);
    expect(actualDue).toEqual(expected);
  });
});

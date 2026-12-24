import { test, expect } from "../fixtures/pages";
import { JsAlertsPage } from "../pages/JsAlertsPage";

test.describe("Alert", () => {
  test.beforeEach(async ({ jsAlertsPage }) => {
    await jsAlertsPage.open();
  });
  test("should click alert successfully", async ({ jsAlertsPage, page }) => {
    //  Check the popup and the result on the page
    const message = await jsAlertsPage.acceptAlert();
    expect(message).toBe("I am a JS Alert");
    await expect(jsAlertsPage.result).toHaveText(
      "You successfully clicked an alert",
    );
  });
  test("should confirm alert successfully", async ({ jsAlertsPage, page }) => {
    //  Check the popup and the result on the page
    const message = await jsAlertsPage.confirmAlert();
    expect(message).toBe("I am a JS Confirm");
    await expect(jsAlertsPage.result).toHaveText("You clicked: Ok");
  });
  test("should cancel alert successfully", async ({ jsAlertsPage, page }) => {
    //  Check the popup and the result on the page
    const message = await jsAlertsPage.cancelAlert();
    expect(message).toBe("I am a JS Confirm");
    await expect(jsAlertsPage.result).toHaveText("You clicked: Cancel");
  });
  test("should enter value in prompt successfully", async ({ jsAlertsPage }) => {
    //  Check the popup and the result on the page
    const enterValue = "Kate";
    const message = await jsAlertsPage.answerPrompt(`${enterValue}`);
    expect(message).toBe("I am a JS prompt");
    await expect(jsAlertsPage.result).toHaveText(`You entered: ${enterValue}`);
  });
  test("should return null when cancel prompt popup", async ({ jsAlertsPage }) => {
    //  Check the popup and the result on the page
    const enterValue = "Kate";
    const message = await jsAlertsPage.cancelPrompt();
    expect(message).toBe("I am a JS prompt");
    await expect(jsAlertsPage.result).toHaveText("You entered: null");
  });
});

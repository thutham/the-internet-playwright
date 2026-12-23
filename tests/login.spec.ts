import { test, expect } from "../fixtures/pages";
import { USERS } from "../test-data/users";
test.describe("Login", () => {
  test(
    "should log in successfully with standard_user",
    { tag: "@smoke" },
    async ({ loginPage, securePage, page }) => {
      await loginPage.open();
      await loginPage.login(USERS.userName, USERS.password);

      await expect(page).toHaveURL(/secure/);
      await expect(securePage.flashMessage).toContainText(
        "You logged into a secure area!",
      );
    },
  );
  const invalidCredentials = [
    {
      username: "abc",
      password: USERS.password,
      errorMessage: "Your username is invalid!",
    },
    {
      username: USERS.userName,
      password: "asc!",
      errorMessage: "Your password is invalid!",
    },
  ];
  for (const i of invalidCredentials) {
    test(`should return error when ${i.errorMessage}`, async ({
      loginPage,
    }) => {
      await loginPage.open();
      await loginPage.login(i.username, i.password);
      await expect(loginPage.flashMessage).toContainText(i.errorMessage);
    });
  }
  test(`should logout successfully`, async ({
    loginPage,
    securePage,
    page,
  }) => {
    await loginPage.open();
    await loginPage.login(USERS.userName, USERS.password);
    await expect(page).toHaveURL(/secure/);
    await expect(securePage.flashMessage).toContainText(
      "You logged into a secure area!",
    );
    
    await securePage.logout();
    await expect(page).toHaveURL(/login/);
    await expect(loginPage.flashMessage).toContainText(
      "You logged out of the secure area!",
    );
  });
});

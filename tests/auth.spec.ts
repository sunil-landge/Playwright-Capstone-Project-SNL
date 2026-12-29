import { test } from "@fixtures/fixtures";
import { data } from "@utils/helpers";

test.describe('User authentication', () => {
  test('Register, logout and log back in', async ({ loginPage, registeredUser }) => {
    await loginPage.logout();
    await loginPage.expectLoggedOut();

    await loginPage.open();
    await loginPage.login(registeredUser.email, registeredUser.password);
    await loginPage.expectLoggedIn(registeredUser.name);
  });

  test('invalid credentials show an error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(data.invalidLogin.email, data.invalidLogin.password);
    await loginPage.expectLoginError();
  });
});
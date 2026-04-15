import BasePage from "./BasePage.js";

export default class LoginPage extends BasePage {
  async openPage() {
    await this.open("/user/signin");
  }

  async submitLogin(email, password) {
    await this.typeByName("email", email);
    await this.typeByName("password", password);
    await this.clickButtonByText("Sign In");
  }

  async submitLoginForce(email, password) {
    await this.driver.executeScript(
      `
      const form = document.querySelector('form');
      form.querySelector('[name="email"]').value = arguments[0];
      form.querySelector('[name="password"]').value = arguments[1];
      form.submit();
      `,
      email,
      password
    );
  }

  async loginFormVisible() {
    return this.pageHasText("Sign In");
  }

  async isOnHomePage() {
    return this.pageHasText("Welcome to the Home Page");
  }
}

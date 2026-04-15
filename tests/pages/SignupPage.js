import BasePage from "./BasePage.js";

export default class SignupPage extends BasePage {
  async openPage() {
    await this.open("/user/signup");
  }

  async submitSignup(username, email, password, cpassword) {
    await this.typeByName("username", username);
    await this.typeByName("email", email);
    await this.typeByName("password", password);
    await this.typeByName("cpassword", cpassword);
    await this.clickButtonByText("Sign Up");
  }

  async submitSignupForce(username, email, password, cpassword) {
    await this.driver.executeScript(
      `
      const form = document.querySelector('form');
      form.querySelector('[name="username"]').value = arguments[0];
      form.querySelector('[name="email"]').value = arguments[1];
      form.querySelector('[name="password"]').value = arguments[2];
      form.querySelector('[name="cpassword"]').value = arguments[3];
      form.submit();
      `,
      username,
      email,
      password,
      cpassword
    );
  }

  async signupFormVisible() {
    return this.pageHasText("Sign Up");
  }
}

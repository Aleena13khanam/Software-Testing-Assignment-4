import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import chromedriver from "chromedriver";
import { expect } from "chai";
import LoginPage from "../pages/LoginPage.js";
import SignupPage from "../pages/SignupPage.js";

describe("Login Page Integration Tests", function () {
  this.timeout(120000);
  let driver;
  let loginPage;
  let signupPage;

  before(async function () {
    const options = new chrome.Options();
    options.addArguments("--headless=new");
    options.addArguments("--disable-gpu");
    options.addArguments("--window-size=1280,800");
    options.addArguments("--no-sandbox");
    options.addArguments("--disable-dev-shm-usage");
    options.addArguments("--remote-allow-origins=*");
    options.setPageLoadStrategy("eager");

    const service = new chrome.ServiceBuilder(chromedriver.path);
    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .setChromeService(service)
      .build();
    await driver.manage().setTimeouts({ implicit: 10000, pageLoad: 15000, script: 15000 });
    loginPage = new LoginPage(driver);
    signupPage = new SignupPage(driver);

    await signupPage.openPage();
    await signupPage.submitSignup("seeduser", "seed@example.com", "123456", "123456");
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("should login with valid credentials", async function () {
    await loginPage.openPage();
    await loginPage.submitLogin("seed@example.com", "123456");
    expect(await loginPage.isOnHomePage()).to.equal(true);
  });

  it("should show error for wrong password", async function () {
    await loginPage.openPage();
    await loginPage.submitLogin("seed@example.com", "wrong123");
    expect(await loginPage.pageHasText("Invalid credentials")).to.equal(true);
  });

  it("should show message for non-existing user", async function () {
    await loginPage.openPage();
    await loginPage.submitLogin("nobody@example.com", "123456");
    expect(await loginPage.pageHasText("User doesn't exist")).to.equal(true);
  });

  it("should show validation error for invalid email format", async function () {
    await loginPage.openPage();
    await loginPage.submitLoginForce("invalid-email", "123456");
    expect(await loginPage.pageHasText("Please enter a valid email")).to.equal(true);
  });

  it("extra: should fail when password is too short", async function () {
    await loginPage.openPage();
    await loginPage.submitLogin("seed@example.com", "123");
    expect(await loginPage.pageHasText("Password must be at least 6 characters")).to.equal(true);
  });

  it("extra: should trim spaces around valid email and login", async function () {
    await loginPage.openPage();
    await loginPage.submitLogin("   seed@example.com   ", "123456");
    expect(await loginPage.isOnHomePage()).to.equal(true);
  });

  it("extra: should reject special characters email", async function () {
    await loginPage.openPage();
    await loginPage.submitLoginForce("bad<>mail@example.com", "123456");
    expect(await loginPage.pageHasText("Please enter a valid email")).to.equal(true);
  });

  it("extra: should reject empty login form submission", async function () {
    await loginPage.openPage();
    await driver.executeScript(`
      const form = document.querySelector('form');
      form.querySelector('[name="email"]').value = '';
      form.querySelector('[name="password"]').value = '';
      form.submit();
    `);
    expect(await loginPage.pageHasText("Please enter a valid email")).to.equal(true);
  });

  it("extra: should handle rapid multiple clicks on sign in", async function () {
    await loginPage.openPage();
    await driver.executeScript(`
      document.querySelector('[name="email"]').value = 'seed@example.com';
      document.querySelector('[name="password"]').value = '123456';
      const button = document.querySelector('button[type="submit"]');
      button.click();
      button.click();
      button.click();
    `);
    expect(await loginPage.isOnHomePage()).to.equal(true);
  });
});

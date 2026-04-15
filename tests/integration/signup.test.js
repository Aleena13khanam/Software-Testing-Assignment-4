import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import chromedriver from "chromedriver";
import { expect } from "chai";
import SignupPage from "../pages/SignupPage.js";

describe("Signup Page Integration Tests", function () {
  this.timeout(120000);
  let driver;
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
    signupPage = new SignupPage(driver);
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("should register with valid data", async function () {
    await signupPage.openPage();
    await signupPage.submitSignup("newuser1", "newuser1@example.com", "123456", "123456");
    expect(await signupPage.pageHasText("User created successfully")).to.equal(true);
  });

  it("should show validation error for invalid email", async function () {
    await signupPage.openPage();
    await signupPage.submitSignupForce("newuser2", "bad-email", "123456", "123456");
    expect(await signupPage.pageHasText("Please enter a valid email")).to.equal(true);
  });

  it("should show error for short password", async function () {
    await signupPage.openPage();
    await signupPage.submitSignupForce("newuser3", "newuser3@example.com", "123", "123");
    expect(await signupPage.pageHasText("Password must be at least 6 characters")).to.equal(true);
  });

  it("should show error for short username", async function () {
    await signupPage.openPage();
    await signupPage.submitSignup("ab", "newuser4@example.com", "123456", "123456");
    expect(await signupPage.pageHasText("Username must be at least 3 characters")).to.equal(true);
  });

  it("extra: should show error when passwords do not match", async function () {
    await signupPage.openPage();
    await signupPage.submitSignupForce("newuser5", "newuser5@example.com", "123456", "654321");
    expect(await signupPage.pageHasText("Passwords don't match")).to.equal(true);
  });

  it("extra: should show user already exists for duplicate signup", async function () {
    await signupPage.openPage();
    await signupPage.submitSignup("newuser1", "newuser1@example.com", "123456", "123456");
    expect(await signupPage.pageHasText("User already exists")).to.equal(true);
  });

  it("extra: should allow special characters in username when length is valid", async function () {
    await signupPage.openPage();
    await signupPage.submitSignup("user_!23", "newuser6@example.com", "123456", "123456");
    expect(await signupPage.pageHasText("User created successfully")).to.equal(true);
  });

  it("extra: should reject empty form submission", async function () {
    await signupPage.openPage();
    await driver.executeScript(`
      const form = document.querySelector('form');
      form.querySelector('[name="username"]').value = '';
      form.querySelector('[name="email"]').value = '';
      form.querySelector('[name="password"]').value = '';
      form.querySelector('[name="cpassword"]').value = '';
      form.submit();
    `);
    expect(await signupPage.pageHasText("Username must be at least 3 characters")).to.equal(true);
  });
});

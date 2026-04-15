import { By } from "selenium-webdriver";

export default class BasePage {
  constructor(driver, baseUrl = "http://localhost:3000") {
    this.driver = driver;
    this.baseUrl = baseUrl;
  }

  async open(path) {
    await this.driver.get(`${this.baseUrl}${path}`);
  }

  async typeByName(name, value) {
    const element = await this.driver.findElement(By.name(name));
    await element.clear();
    await element.sendKeys(value);
  }

  async clickButtonByText(text) {
    const button = await this.driver.findElement(
      By.xpath(`//button[contains(normalize-space(.), "${text}")]`)
    );
    await button.click();
  }

  async pageHasText(text) {
    for (let i = 0; i < 10; i++) {
      try {
        const body = await this.driver.findElement(By.tagName("body"));
        const bodyText = await body.getText();
        if (bodyText.includes(text)) {
          return true;
        }
      } catch (error) {
        // this can happen during page refresh/navigation, retry in next loop
      }
      await this.driver.sleep(200);
    }
    return false;
  }
}

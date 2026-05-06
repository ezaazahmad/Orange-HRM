import { Page, Locator } from "@playwright/test";

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string) {
    await this.page.goto(path, { waitUntil: "load" });
  }

  async click(element: string) {
    const locator = this.page.locator(element);
    await locator.waitFor({ state: "visible" });
    await locator.click();
  }

  async fill(element: string, value: string) {
    const locator = this.page.locator(element);
    await locator.waitFor({ state: "visible" });
    await locator.fill(value);
  }

  async getText(element: string) {
    return await this.page.locator(element).innerText();
  }

  async waitForVisible(element: string) {
    await this.page.locator(element).waitFor({ state: "visible" });
  }

  async waitForInvisible(element: string) {
    await this.page.locator(element).waitFor({ state: "hidden" });
  }

  async waitForURL(path: string) {
    await this.page.waitForURL(path);
  }
}

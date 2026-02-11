import { type Page, expect, type Locator } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;
  protected readonly baseURL: string = '';

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string) {
    await this.page.goto(path);
  }

  async verifyUrl(pattern: RegExp | string) {
    await expect(this.page).toHaveURL(pattern);
  }

  async verifyTitle(pattern: RegExp | string) {
    await expect(this.page).toHaveTitle(pattern);
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  getCurrentUrl(): string {
    return this.page.url();
  }

  async getToastMessage(): Promise<string> {
    const toast = this.page.getByRole('alert');
    await expect(toast).toBeVisible();
    return await toast.innerText();
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }
}
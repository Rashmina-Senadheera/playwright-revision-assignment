import { type Locator, type Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly sortDropdown: Locator;
  readonly productCards: Locator;
  readonly firstCardImg: Locator;
  
  // Navigation
  readonly navHome: Locator;
  readonly navSignIn: Locator;
  readonly navCart: Locator;
  readonly navUserMenu: Locator;
  
  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.sortDropdown = page.locator('[data-test="sort"]');
    this.productCards = page.locator('.card');
    this.firstCardImg = this.productCards.locator('.card-img-top');
    
    this.navHome = page.locator('[data-test="nav-home"]');
    this.navSignIn = page.locator('[data-test="nav-sign-in"]');
    this.navCart = page.locator('[data-test="nav-cart"]');
    this.navUserMenu = page.locator('[data-test="nav-menu"]');
  }

  private async waitForProductGridReload(action: () => Promise<void>) {
    const responsePromise = this.page.waitForResponse(response => 
      response.url().includes('products') && response.status() === 200
    );

    await action();

    await responsePromise;
    
    await this.ensureFirstProductVisible();
  }

  async ensureFirstProductVisible() {
    const firstCard = this.productCards.first();
    await firstCard.waitFor({ state: 'visible', timeout: 10000 });
    await expect(this.firstCardImg.first()).toBeVisible();
  }

  async searchProduct(term: string) {
    await this.searchInput.fill(term);
    await this.waitForProductGridReload(async () => {
        await this.searchButton.click();
      });
  }

  async selectSort(option: string) {
    await this.waitForProductGridReload(async () => {
        await this.sortDropdown.selectOption(option);
      });
  }

  async getProductNames(): Promise<string[]> {
    return await this.productCards.locator('.card-title').allInnerTexts();
  }

  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.productCards.locator('[data-test="product-price"]').allInnerTexts();
    return priceTexts.map(price => parseFloat(price.replace('$', '').trim()));
  }

  async clickProduct(name: string) {
    const card = this.productCards.filter({ hasText: name }).first();
    await card.waitFor({ state: 'visible' });
 
    await card.scrollIntoViewIfNeeded();
    await card.click();
  }

  async filterByCategory(categoryName: string) {
    await this.page.getByRole('checkbox', { name: categoryName }).check();
    await expect(this.page).toHaveURL(/.*category.*/);
    await expect(this.productCards.first()).toBeVisible();
  }
}
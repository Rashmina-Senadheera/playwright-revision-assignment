import { type Locator, type Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('[data-test="product-name"]');
    this.productPrice = page.locator('[data-test="unit-price"]');
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.toastMessage = page.getByRole('alert'); 
  }

  async getProductName(): Promise<string> {
    return await this.productName.innerText();
  }

  async setQuantity(qty: number) {
    await this.quantityInput.clear();
    await this.quantityInput.fill(qty.toString());
  }

  async addToCart() {
    const responsePromise = this.page.waitForResponse(resp => 
      resp.url().includes('/carts') && resp.status() === 200 || resp.status() === 201
    );
    
    await this.addToCartButton.click();
    await responsePromise;
    
    await expect(this.toastMessage).toBeVisible();
  }
}
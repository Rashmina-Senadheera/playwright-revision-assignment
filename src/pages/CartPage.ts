import { type Locator, type Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly totalAmount: Locator;
  readonly proceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('tbody tr');
    this.totalAmount = page.locator('[data-test="cart-total"]');
    this.proceedButton = page.locator('[data-test="proceed-1"]');
  }

  async getCartItemCount(): Promise<number> {
    await this.totalAmount.waitFor({ state: 'visible' }); 
    return await this.cartItems.count();
  }

  async getTotal(): Promise<number> {
    const text = await this.totalAmount.innerText();
    // Handles "Total: $100.00"
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getProductQuantity(productName: string): Promise<number> {
    const row = this.cartItems.filter({ hasText: productName });
    await expect(row).toBeVisible();
    
    const qtyInput = row.locator('[data-test="product-quantity"]');
    return parseFloat(await qtyInput.inputValue());
  }

  async proceedToCheckout() {
    await this.proceedButton.click();
  }

  

  
}
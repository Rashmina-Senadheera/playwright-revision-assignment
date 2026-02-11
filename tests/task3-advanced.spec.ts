import { test, expect } from '@playwright/test';
import * as users from '../test-data/users.json';

test.describe('Task 3: Advanced Interactions', () => {

  test('3.1 - Keyboard Navigation', async ({ page }) => {
    await page.goto('/auth/login');

    const emailInput = page.locator('[data-test="email"]');
    const passwordInput = page.locator('[data-test="password"]');

    //Focus on email input
    await emailInput.focus();
    await expect(emailInput).toBeFocused();
    await emailInput.fill(users.validCustomer.email);

    //Focus on password input
    await page.keyboard.press('Tab');
    await expect(passwordInput).toBeFocused();
    await page.keyboard.type(users.validCustomer.password);
    
    await page.keyboard.press('Enter');

    //Verify login
    await expect(page).toHaveURL(/\admin\/dashboard/);

    await expect(page.locator('[data-test="nav-menu"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-menu"]')).toContainText(' John Doe ');
  });

  test('3.2 - Product Image Interaction', async ({ page }) => {
    await page.goto('/');

    //Click the first product
    const firstCard = page.locator('.card').first();
    const firstCardImg = firstCard.locator('.card-img-top');

    await expect(firstCard).toBeVisible();
    await expect(firstCardImg).toBeVisible();
    await firstCard.click();
    await expect(page).toHaveURL(/\product/);

    //Verify product details
    await expect(page.locator('[data-test="product-name"]')).toBeVisible();
    await expect(page.locator('[data-test="unit-price"]')).toBeVisible();

    //Verify main image is visible
    const mainImage = page.locator('.figure-img'); 
    await expect(mainImage).toBeVisible();

    // Check for attributes
    await expect(mainImage).toHaveAttribute('src', /.*jpeg|png|jpg|avif/);
  });

  test('3.3 - Add to Cart with Quantity', async ({ page }) => {
    await page.goto('/');
    
    //Click the first product
    const firstCard = page.locator('.card').first();
    const firstCardImg = firstCard.locator('.card-img-top');

    await expect(firstCard).toBeVisible();
    await expect(firstCardImg).toBeVisible();
    await firstCard.click();
    await expect(page).toHaveURL(/\product/);

    //Fill 3 for quantity
    const qtyInput = page.locator('[data-test="quantity"]');
    await expect(qtyInput).toBeVisible();
    await qtyInput.clear();
    await qtyInput.fill('3');

    //Click Add to Cart
    const addToCartBtn = page.locator('[data-test="add-to-cart"]');

    const responsePromise = page.waitForResponse(response => 
        response.url().includes('/carts') && response.ok()
      );

    await addToCartBtn.click();

    await responsePromise;

    //Verify success message
    const toast = page.getByRole('alert');
    await expect(toast).toBeVisible();
    await expect(toast).toContainText('Product added to shopping cart');

    const cartQty = page.locator('[data-test="cart-quantity"]');
    await expect(cartQty).toBeVisible();
    const qtyText = await cartQty.innerText();
    expect(parseFloat(qtyText)).toBeGreaterThan(0);

    //Click cart icon
    await page.locator('[data-test="nav-cart"]').click();

    //Verify quantity in cart
    const cartInputQty = page.locator('[data-test="product-quantity"]');
    await expect(cartInputQty).toBeVisible();
    const inputValue = await cartInputQty.inputValue();
    expect(parseFloat(inputValue)).toBeGreaterThan(0);
  });

  test('3.4 - Hover Effects', async ({ page }) => {
    await page.goto('/');

    const productCard = page.locator('.card').first();

    await expect(productCard).toBeVisible();
    await productCard.click();

    const initialShadow = await productCard.evaluate(el => window.getComputedStyle(el).boxShadow);

    await productCard.hover();

    await page.waitForTimeout(300);

    const finalShadow = await productCard.evaluate(el => window.getComputedStyle(el).boxShadow);


    if (initialShadow === finalShadow) {
      console.log('No hover effects found on product card.');
    } else {
      console.log('Hover effect detected on product card.');
    }

    const categoriesMenu = page.locator('[data-test="nav-categories"]');
    await categoriesMenu.hover();

    await expect.soft(categoriesMenu).toBeVisible();
  });

  test('3.5 - Browser Back/Forward Navigation', async ({ page }) => {
    await page.goto('/');
    
    const homeUrl = page.url();

    //Navigate to a product
    const firstCard = page.locator('.card').first();
    const firstCardImg = firstCard.locator('.card-img-top');

    await expect(firstCard).toBeVisible();
    await expect(firstCardImg).toBeVisible();
    await firstCard.click();
    await expect(page).toHaveURL(/\product/);

    //Go Back
    await page.goBack();
    
    //Verify home
    await expect(page).toHaveURL(homeUrl);
    await expect(page.locator('[data-test="nav-categories"]')).toBeVisible();

    //Go Forward
    await page.goForward();

    await expect(page).toHaveURL(/.*product/);
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();
  });

  test('3.6 - Registration Form', async ({ page }) => {
    await page.goto('/auth/register');

    const newUser = users.newUser;
    
    const firstName = page.locator('[data-test="first-name"]');
    const lastName = page.locator('[data-test="last-name"]');
    const dob = page.locator('[data-test="dob"]');
    const address = page.locator('[data-test="street"]');
    const postcode = page.locator('[data-test="postal_code"]');
    const city = page.locator('[data-test="city"]');
    const state = page.locator('[data-test="state"]');
    const country = page.locator('[data-test="country"]');
    const phone = page.locator('[data-test="phone"]');
    
    await firstName.focus();
    await firstName.fill(newUser.firstName);

    await page.keyboard.press('Tab');
    await expect(lastName).toBeFocused();
    await page.keyboard.type(newUser.lastName);

    await page.keyboard.press('Tab');
    await expect(dob).toBeFocused();
    await page.keyboard.type(newUser.dob);

    await address.fill(newUser.address);

    await postcode.fill(newUser.postcode);

    await city.fill(newUser.city);

    await state.fill(newUser.state);

    await country.selectOption(newUser.country);

    await phone.fill(newUser.phone);

    await expect(firstName).toHaveValue(newUser.firstName);
    await expect(lastName).toHaveValue(newUser.lastName);
    await expect(dob).toHaveValue(newUser.dob);
    await expect(address).toHaveValue(newUser.address);
    await expect(postcode).toHaveValue(newUser.postcode);
    await expect(city).toHaveValue(newUser.city);
    await expect(state).toHaveValue(newUser.state);
    await expect(country).toHaveValue(newUser.country);
    await expect(phone).toHaveValue(newUser.phone);

   
  });

});
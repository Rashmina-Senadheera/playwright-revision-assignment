import { test, expect } from '@playwright/test';
import * as users from '../test-data/users.json';

test.describe('Task 2: Core UI Automation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('2.1 & 2.2 - Login Flow', async ({ page }) => {
    await page.goto('/auth/login');

    //2.2 - Invalid Login
    await page.getByPlaceholder('Email').fill(users.invalidCustomer.email);
    await page.locator('#password').fill(users.invalidCustomer.password);
    await page.getByRole('button', { name: 'Login' }).click();

    const errorAlert = page.locator('.alert-danger');
    await expect.soft(errorAlert).toBeVisible();
    await expect.soft(errorAlert).toContainText(/Invalid email or password/);

    //2.1 - Valid Login
    await page.reload();
    await page.getByLabel('Email').fill(users.validCustomer.email);
    await page.locator('#password').fill(users.validCustomer.password);
    await page.locator('.btnSubmit').click();

    //Verify URL after login
    await expect(page).toHaveURL(/\admin\/dashboard/);

    await expect(page.locator('[data-test="nav-menu"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-menu"]')).toContainText(' John Doe ');
  });

  test('2.3 - Product Search', async ({ page }) => {
    await page.goto('/');

    const searchTerm = 'pliers';
    
    const searchInput = page.getByPlaceholder('Search');
    await searchInput.fill(searchTerm);
    await searchInput.press('Enter');

    const productGrid = page.locator('.col-md-9');
    await expect(productGrid).toContainText(searchTerm, { ignoreCase: true });
  });

  test('2.4 - Product Sorting', async ({ page }) => {
    await page.goto('/');

    const sortSelect = page.locator('[data-test="sort"]');
    const productPrice = page.locator('[data-test="product-price"]');
    const cardTitle = page.locator('.card-title').first();
    //Select Name (A-Z)
    await sortSelect.selectOption('name,asc');
    await expect(cardTitle).not.toHaveText('')

    const oldFirstItem = await cardTitle.innerText();
 
    const firstProduct = await page.locator('.card-title').first();
    const lastProduct = await page.locator('.card-title').last();
    
    const firstProductName = await firstProduct.innerText();
    const lastProductName = await lastProduct.innerText();
    
    //Verify A-Z sorting
    expect(firstProductName.localeCompare(lastProductName)).toBeLessThanOrEqual(0);


    //Select Price (Low-High)
    await sortSelect.selectOption('price,asc');

    await expect(cardTitle).not.toHaveText(oldFirstItem);

    await expect(productPrice.first()).toBeVisible();

    const prices = await productPrice.allInnerTexts();
    expect(prices.length).toBeGreaterThan(0);
    console.log(prices)
    const firstPrice = parseFloat(prices[0].replace('$', ''));
    const lastPrice = parseFloat(prices[prices.length - 1].replace('$', ''));

    console.log(firstPrice)
    console.log(lastPrice)

    //Verify Low-High sorting
    expect(lastPrice).toBeGreaterThanOrEqual(firstPrice);

  });

  test('2.5 - Category Filtering', async ({ page }) => {
    await page.goto('/');

    // Click Hand Tools category filter
    const handToolsCheckbox = page.getByLabel('Hand Tools');
    await handToolsCheckbox.check();

    // Verify updates
    await expect(page.locator('.card')).not.toHaveCount(0); 

    const productTitles = await page.locator('.card-title').allInnerTexts();
      
    // Sub Categories expected for "Hand Tools"
    const validKeywords = ['Hammer', 'Pliers', 'Wrench', 'Screwdriver', 'Saw', 'Cutter', 'Chisel', 'Measure', 'Clamp'];

    for (const title of productTitles) {
        //Verify title contains the keywords
        const isHandTool = validKeywords.some(keyword => title.includes(keyword));
        
        //Verify category is included
        expect.soft(isHandTool, `Product "${title}" does not appear to contain a Hand Tool keyword`).toBeTruthy();
    }

  });

  test('2.6 - Contact Form', async ({ page }) => {
    await page.goto('/contact');

    // Fill required fields [cite: 162-167]
    await page.getByPlaceholder('Your first name *').fill(users.contactData.firstName);
    await page.getByPlaceholder('Your last name *').fill(users.contactData.lastName);
    await page.getByPlaceholder('Your email *').fill(users.contactData.email);
    await page.locator('#subject').selectOption(users.contactData.subject);
    await page.locator('#message').fill(users.contactData.message);

    await page.getByRole('button', { name: 'Send' }).click();

    // Verify success [cite: 169]
    await expect(page.locator('.alert-success')).toBeVisible();
    await expect(page.locator('.alert-success')).toHaveText(/Thanks for your message! We will contact you shortly./);
  });
});
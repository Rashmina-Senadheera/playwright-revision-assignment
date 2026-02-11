import { test, expect } from '../fixtures/test-fixture';
import userData from '../test-data/users.json';

test.describe('Task 4: Page Object Model Refactor', () => {

  test('Test 1: Login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login(userData.validCustomer.email, userData.validCustomer.password);
    await expect(page).toHaveURL(/\/admin\/dashboard/);
  });


  test('Test 2: Login with invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid@test.com', 'wrongpassword');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid email or password');
  });

  test('Test 3: Search for a product', async ({ homePage }) => {
    await homePage.ensureFirstProductVisible();
    await homePage.searchProduct('Pliers');
    
    const names = await homePage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    const hasPliers = names.some(name => name.includes('Pliers'));
    expect(hasPliers).toBeTruthy();
  });

  test('Test 4: Sort products by name', async ({ homePage }) => {

    
    await homePage.ensureFirstProductVisible();
    await homePage.selectSort('name,asc');
    await homePage.ensureFirstProductVisible();
    const names = await homePage.getProductNames();
    const sortedNames = [...names].sort();
    
    expect(names).toEqual(sortedNames);
  });

  test('Test 5: Add product to cart', async ({ homePage, productPage, cartPage }) => {
    await homePage.ensureFirstProductVisible();

    await homePage.clickProduct('Bolt Cutters');

    await productPage.setQuantity(3);
    await productPage.addToCart();

    await homePage.navCart.click();
    
    const count = await cartPage.getCartItemCount();
    expect(count).toBeGreaterThan(0);
    
    const total = await cartPage.getTotal();
    expect(total).toBeGreaterThan(0);
  });

  test('Test 6: Submit contact form', async ({ contactPage }) => {
    await contactPage.fillContactForm(userData.contactData);
    
    await contactPage.submitForm();
    
    const successMsg = await contactPage.getSuccessMessage();
    expect(successMsg).toContain('Thanks for your message');
  });

  test('Test 7: Verify authenticated user access', async ({ authenticatedPage, page }) => {
    await expect(authenticatedPage.navUserMenu).toBeVisible();
    await expect(authenticatedPage.navUserMenu).toContainText(' John Doe ');

    await authenticatedPage.navUserMenu.click();
    await page.getByRole('link', { name: 'Dashboard' }).click();
    
    await expect(page).toHaveURL(/\/admin\/dashboard/);
  });
});
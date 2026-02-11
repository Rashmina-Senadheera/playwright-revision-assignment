import { test, expect } from '../fixtures/test-fixture';
import userData from '../test-data/users.json';

test.describe('Task 5: End-to-End Workflow', () => {

  test('E2E: New Customer First Purchase', async ({ 
    homePage, 
    productPage, 
    cartPage, 
    loginPage, 
    page 
  }) => {
    
    console.log('Step 1: Navigating to Home Page...');

    await homePage.navigate('/'); 

    await homePage.ensureFirstProductVisible();
    await expect(page).toHaveTitle(/Practice Software Testing/);


    console.log('Step 2: Searching for "Pliers"...');
    await homePage.searchProduct('Pliers');
    

    const foundProducts = await homePage.getProductNames();
    expect.soft(foundProducts.length, 'Should find at least one product').toBeGreaterThan(0);


    console.log('Step 3: Clicking product "Pliers"...');
    await homePage.clickProduct('Pliers');


    console.log('Step 4: Verifying product details...');
    const name = await productPage.getProductName();
    expect(name).toContain('Pliers');
    
    await expect(productPage.productPrice).toBeVisible();


    console.log('Step 5: Setting quantity to 2...');
    await productPage.setQuantity(2);

    console.log('Step 6: Adding to cart...');
    await productPage.addToCart(); 

    console.log('Step 7: Navigating to Cart...');
    await homePage.navCart.click();
    
    const count = await cartPage.getCartItemCount();
    expect(count).toBeGreaterThan(0);
    
    const qty = await cartPage.getProductQuantity('Pliers');
    expect(qty).toBe(2); 
    const total = await cartPage.getTotal();
    console.log(`Cart Total: $${total}`);
    expect(total).toBeGreaterThan(0);

    console.log('Step 8: Navigating to Login...');
    await homePage.navSignIn.click();

    console.log('Step 9: Logging in...');
    await loginPage.login(userData.validCustomer.email, userData.validCustomer.password);

    console.log('Step 10: Verifying login success...');
    await expect(page).toHaveURL(/\/admin\/dashboard/);
    await expect(homePage.navUserMenu).toContainText(' John Doe ');

    console.log('Step 11: returning to Cart to verify persistence...');
    await homePage.navCart.click();
    
    const countAfterLogin = await cartPage.getCartItemCount();
    expect(countAfterLogin).toBe(count);
    
    console.log('Step 12: Testing Browser Back/Forward...');
    await cartPage.goBack(); 
    await expect(page).toHaveURL(/\/admin\/dashboard/);
    
    await cartPage.goForward(); 
    await expect(page).toHaveURL(/.*checkout/);

    console.log('E2E Test Completed Successfully!');
  });
});
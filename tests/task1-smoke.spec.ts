import {test,expect} from '@playwright/test'

test.describe('Task 1 - Smoke Tests', () => {
    test('1.1 — Home Page Loads', async ({page}) => {
        await page.goto('/');

        //Verify the page title
        await expect(page).toHaveTitle(/Practice Software Testing/);

        //Verify the page URL
        await expect(page).toHaveURL('https://practicesoftwaretesting.com/');

        //Verify the site logo/header
        const logo = page.locator('.navbar-brand');
        await expect(logo).toBeVisible();
    });

    test('1.2 — Navigation Links Work', async ({page}) => {
        //Link locators
        const home = page.locator('.nav-link', { hasText: 'Home' });
        const categories = page.locator('.nav-link', { hasText: ' Categories ' });
        const contact = page.locator('.nav-link', { hasText: 'Contact' });
        const signIn = page.locator('.nav-link', { hasText: 'Sign in' });

        await page.goto('/');

        //Verify navigation elements
        await expect(home).toBeVisible();
        await expect(categories).toBeVisible();
        await expect(contact).toBeVisible();
        await expect(signIn).toBeVisible();
    
        //Click on Contact and verify URL
        await contact.click();
        await expect(page).toHaveURL(/contact/);
    });

    test('1.3 — Products Are Displayed', async ({page}) => {
        await page.goto('/');

        //Verify one product card 
        const productCard = page.locator('.card').first();
        await expect(productCard).toBeVisible();

        //Verify product name and price
        const productName = productCard.locator('.card-title');
        const productPrice = productCard.locator('[data-test="product-price"]');
        
        await expect(productName).not.toBeEmpty();
        await expect(productPrice).not.toBeEmpty();
    });

    test('1.4 —  Login Page Accessible', async ({page}) => {
        await page.goto('/auth/login');

        //Verify input fields and login button
        await expect(page.locator('#email')).toBeVisible();
        await expect(page.locator('#password')).toBeVisible();
        await expect(page.locator('.btnSubmit')).toBeVisible();
    });

})
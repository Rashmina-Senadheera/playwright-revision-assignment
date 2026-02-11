import { test as base } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductPage } from '../src/pages/ProductPage';
import { CartPage } from '../src/pages/CartPage';
import { ContactPage } from '../src/pages/ContactPage';
import { RegistrationPage } from '../src/pages/RegistrationPage';
import userData from '../test-data/users.json';


type MyFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartPage;
  contactPage: ContactPage;
  registrationPage: RegistrationPage;
  authenticatedPage: HomePage;
};


export const test = base.extend<MyFixtures>({
  
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.navigate('/');
    await use(homePage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/auth/login');
    await use(loginPage);
  },

  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  contactPage: async ({ page }, use) => {
    const contactPage = new ContactPage(page);
    await contactPage.navigate('/contact');
    await use(contactPage);
  },

  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.navigate('/auth/register');
    await use(registrationPage);
  },


  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);


    await loginPage.navigate('/auth/login');
    await loginPage.login(userData.validCustomer.email, userData.validCustomer.password);
    
    await homePage.verifyUrl(/\/admin\/dashboard/);
    
    await homePage.navigate('/');

    await use(homePage);

  },
});

export { expect } from '@playwright/test';
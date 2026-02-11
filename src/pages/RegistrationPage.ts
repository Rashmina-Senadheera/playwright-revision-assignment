import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {
  // Using getByLabel as preferred in Task 3 for better resilience
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dobInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly countrySelect: Locator;
  readonly postcodeInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByLabel('First name');
    this.lastNameInput = page.getByLabel('Last name');
    this.dobInput = page.getByLabel('Date of Birth');
    this.addressInput = page.getByLabel('Street'); // Label in UI is Street
    this.cityInput = page.getByLabel('City');
    this.stateInput = page.getByLabel('State');
    this.countrySelect = page.getByLabel('Country');
    this.postcodeInput = page.getByLabel('Postal code');
    this.phoneInput = page.getByLabel('Phone');
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.getByLabel('Password');
    this.registerButton = page.locator('[data-test="register-submit"]');
  }

  async fillRegistrationForm(data: any) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.dobInput.fill(data.dob);
    await this.addressInput.fill(data.address);
    await this.cityInput.fill(data.city);
    await this.stateInput.fill(data.state);
    await this.countrySelect.selectOption(data.country);
    await this.postcodeInput.fill(data.postcode);
    await this.phoneInput.fill(data.phone);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
  }

  async submitRegistration() {
    await this.registerButton.click();
  }
}
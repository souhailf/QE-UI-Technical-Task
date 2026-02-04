import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for the Holiday Calculator Start/Landing Page
 * URL: https://www.gov.uk/calculate-your-holiday-entitlement
 */
export class HolidayCalculatorStartPage extends BasePage {
  readonly startNowButton: Locator;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.startNowButton = page.getByRole('button', { name: 'Start now' });
    this.pageHeading = page.getByRole('heading', { name: 'Calculate holiday entitlement' });
  }

  /**
   * Navigate to the Holiday Calculator start page
   */
  async navigate(): Promise<void> {
    await this.goto('/calculate-your-holiday-entitlement');
    await this.waitForPageLoad();
  }

  /**
   * Click the "Start now" button to begin the journey
   */
  async clickStartNow(): Promise<void> {
    await this.startNowButton.click();
  }

  /**
   * Verify the page has loaded correctly
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }
}

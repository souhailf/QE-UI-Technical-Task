import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for "Number of days worked per week?" page
 * Appears in the regular hours flow when days per week is selected
 */
export class DaysWorkedPerWeekPage extends BasePage {
  readonly pageHeading: Locator;
  readonly daysInput: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { 
      name: 'Number of days worked per week?' 
    });
    this.daysInput = page.locator('#response');
    this.continueButton = page.locator('button.gem-c-button--bottom-margin');
  }

  /**
   * Enter the number of days worked per week
   */
  async enterDaysWorked(days: string): Promise<void> {
    await this.daysInput.fill(days);
  }

  /**
   * Click continue button
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Complete the days worked per week page
   */
  async completeDaysWorked(days: string): Promise<void> {
    await this.enterDaysWorked(days);
    await this.continue();
  }

  /**
   * Verify the page has loaded correctly
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }
}

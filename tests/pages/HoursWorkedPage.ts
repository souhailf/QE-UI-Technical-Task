import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for "How many hours has the employee worked in the pay period?" page
 * Appears in the irregular hours flow
 */
export class HoursWorkedPage extends BasePage {
  readonly pageHeading: Locator;
  readonly hoursInput: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { 
      name: 'How many hours has the employee worked in the pay period?' 
    });
    this.hoursInput = page.locator('#response');
    this.continueButton = page.locator('button.gem-c-button--bottom-margin');
  }

  /**
   * Enter the number of hours worked
   */
  async enterHoursWorked(hours: string): Promise<void> {
    await this.hoursInput.fill(hours);
  }

  /**
   * Click continue button
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Complete the hours worked page
   */
  async completeHoursWorked(hours: string): Promise<void> {
    await this.enterHoursWorked(hours);
    await this.continue();
  }

  /**
   * Verify the page has loaded correctly
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }
}

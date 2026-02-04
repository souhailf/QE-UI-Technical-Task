import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for "Does the employee work irregular hours or for part of the year?" page
 * This is the first question after clicking Start now
 */
export class IrregularHoursPage extends BasePage {
  readonly pageHeading: Locator;
  readonly yesRadio: Locator;
  readonly noRadio: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { 
      name: 'Does the employee work irregular hours or for part of the year?' 
    });
    this.yesRadio = page.locator('input[value="irregular-hours-and-part-year"]');
    this.noRadio = page.locator('input[value="regular"]');
    this.continueButton = page.locator('button.gem-c-button--bottom-margin');
  }

  /**
   * Select "Yes" for irregular hours
   */
  async selectYes(): Promise<void> {
    await this.yesRadio.click();
  }

  /**
   * Select "No" for regular hours
   */
  async selectNo(): Promise<void> {
    await this.noRadio.click();
  }

  /**
   * Click continue button
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Complete the irregular hours question
   */
  async answerIrregularHours(isIrregular: boolean): Promise<void> {
    if (isIrregular) {
      await this.selectYes();
    } else {
      await this.selectNo();
    }
    await this.continue();
  }

  /**
   * Verify the page has loaded correctly
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }
}

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { DateHelper } from '../utils/dateHelper';

/**
 * Page Object for "What was the employment start date?" page
 * Appears in part-year calculations
 */
export class EmploymentStartDatePage extends BasePage {
  readonly pageHeading: Locator;
  readonly dayInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'What was the employment start date?' });
    this.dayInput = page.locator('input[name="response[day]"]');
    this.monthInput = page.locator('input[name="response[month]"]');
    this.yearInput = page.locator('input[name="response[year]"]');
    this.continueButton = page.locator('button.gem-c-button--bottom-margin');
  }

  /**
   * Enter the employment start date
   */
  async enterStartDate(day: string, month: string, year: string): Promise<void> {
    await this.dayInput.fill(day);
    await this.page.waitForTimeout(500);
    await this.monthInput.fill(month);
    await this.page.waitForTimeout(500);
    await this.yearInput.fill(year);
    await this.page.waitForTimeout(500);
  }

  /**
   * Enter employment start date from a Date object
   */
  async enterStartDateFromDate(date: Date): Promise<void> {
    const { day, month, year } = DateHelper.getDateComponents(date);
    await this.enterStartDate(day, month, year);
  }

  /**
   * Click continue button
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Complete the employment start date page
   */
  async completeStartDate(date: Date): Promise<void> {
    await this.enterStartDateFromDate(date);
    await this.continue();
  }

  /**
   * Verify the page has loaded correctly
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }
}

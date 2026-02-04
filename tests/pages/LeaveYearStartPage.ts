import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { DateHelper } from '../utils/dateHelper';

/**
 * Page Object for "When does the leave year start?" page
 * Appears in both irregular and regular hours flows
 */
export class LeaveYearStartPage extends BasePage {
  readonly pageHeading: Locator;
  readonly dayInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'When does the leave year start?' });
    this.dayInput = page.locator('input[name="response[day]"]');
    this.monthInput = page.locator('input[name="response[month]"]');
    this.yearInput = page.locator('input[name="response[year]"]');
    this.continueButton = page.locator('button.gem-c-button--bottom-margin');
  }

  /**
   * Enter the leave year start date
   */
  async enterLeaveYearStartDate(day: string, month: string, year: string): Promise<void> {
    await this.dayInput.fill(day);
    await this.page.waitForTimeout(500);
    await this.monthInput.fill(month);
    await this.page.waitForTimeout(500);
    await this.yearInput.fill(year);
    await this.page.waitForTimeout(500);
  }

  /**
   * Enter leave year start date from a Date object
   */
  async enterLeaveYearStartDateFromDate(date: Date): Promise<void> {
    const { day, month, year } = DateHelper.getDateComponents(date);
    await this.enterLeaveYearStartDate(day, month, year);
  }

  /**
   * Click continue button
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Complete the leave year start date page
   */
  async completeLeaveYearStart(date: Date): Promise<void> {
    await this.enterLeaveYearStartDateFromDate(date);
    await this.continue();
  }

  /**
   * Verify the page has loaded correctly
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }
}

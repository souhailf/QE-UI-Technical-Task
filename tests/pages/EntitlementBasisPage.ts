import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for "Is the holiday entitlement based on:" page
 * Appears in the regular hours flow
 */
export class EntitlementBasisPage extends BasePage {
  readonly pageHeading: Locator;
  readonly daysWorkedPerWeekRadio: Locator;
  readonly hoursWorkedPerWeekRadio: Locator;
  readonly annualisedHoursRadio: Locator;
  readonly compressedHoursRadio: Locator;
  readonly shiftsRadio: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { 
      name: 'Is the holiday entitlement based on:' 
    });
    this.daysWorkedPerWeekRadio = page.locator('input[value="days-worked-per-week"]');
    this.hoursWorkedPerWeekRadio = page.locator('input[value="hours-worked-per-week"]');
    this.annualisedHoursRadio = page.locator('input[value="annualised-hours"]');
    this.compressedHoursRadio = page.locator('input[value="compressed-hours"]');
    this.shiftsRadio = page.locator('input[value="shift-worker"]');
    this.continueButton = page.locator('button.gem-c-button--bottom-margin');
  }

  /**
   * Select "days worked per week" option
   */
  async selectDaysWorkedPerWeek(): Promise<void> {
    await this.daysWorkedPerWeekRadio.click();
  }

  /**
   * Select "hours worked per week" option
   */
  async selectHoursWorkedPerWeek(): Promise<void> {
    await this.hoursWorkedPerWeekRadio.click();
  }

  /**
   * Select "annualised hours" option
   */
  async selectAnnualisedHours(): Promise<void> {
    await this.annualisedHoursRadio.click();
  }

  /**
   * Select "compressed hours" option
   */
  async selectCompressedHours(): Promise<void> {
    await this.compressedHoursRadio.click();
  }

  /**
   * Select "shifts" option
   */
  async selectShifts(): Promise<void> {
    await this.shiftsRadio.click();
  }

  /**
   * Click continue button
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Complete the entitlement basis selection
   */
  async selectEntitlementBasis(basis: 'days' | 'hours' | 'annualised' | 'compressed' | 'shifts'): Promise<void> {
    switch (basis) {
      case 'days':
        await this.selectDaysWorkedPerWeek();
        break;
      case 'hours':
        await this.selectHoursWorkedPerWeek();
        break;
      case 'annualised':
        await this.selectAnnualisedHours();
        break;
      case 'compressed':
        await this.selectCompressedHours();
        break;
      case 'shifts':
        await this.selectShifts();
        break;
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

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for "Do you want to work out holiday:" page
 * Appears in the regular hours flow
 */
export class WorkingPeriodPage extends BasePage {
  readonly pageHeading: Locator;
  readonly fullLeaveYearRadio: Locator;
  readonly startingPartWayRadio: Locator;
  readonly leavingPartWayRadio: Locator;
  readonly startingAndLeavingRadio: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { 
      name: 'Do you want to work out holiday:' 
    });
    this.fullLeaveYearRadio = page.locator('input[value="full-year"]');
    this.startingPartWayRadio = page.locator('input[value="starting"]');
    this.leavingPartWayRadio = page.locator('input[value="leaving"]');
    this.startingAndLeavingRadio = page.locator('input[value="starting-and-leaving"]');
    this.continueButton = page.locator('button.gem-c-button--bottom-margin');
  }

  /**
   * Select "for a full leave year" option
   */
  async selectFullLeaveYear(): Promise<void> {
    await this.fullLeaveYearRadio.click();
  }

  /**
   * Select "for someone starting part way through a leave year" option
   */
  async selectStartingPartWay(): Promise<void> {
    await this.startingPartWayRadio.click();
  }

  /**
   * Select "for someone leaving part way through a leave year" option
   */
  async selectLeavingPartWay(): Promise<void> {
    await this.leavingPartWayRadio.click();
  }

  /**
   * Select "for someone starting and leaving part way through a leave year" option
   */
  async selectStartingAndLeaving(): Promise<void> {
    await this.startingAndLeavingRadio.click();
  }

  /**
   * Click continue button
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Complete the working period selection
   */
  async selectWorkingPeriod(period: 'full' | 'starting' | 'leaving' | 'both'): Promise<void> {
    switch (period) {
      case 'full':
        await this.selectFullLeaveYear();
        break;
      case 'starting':
        await this.selectStartingPartWay();
        break;
      case 'leaving':
        await this.selectLeavingPartWay();
        break;
      case 'both':
        await this.selectStartingAndLeaving();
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

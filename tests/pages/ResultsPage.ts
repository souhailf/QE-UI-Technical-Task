import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for the Results Page
 * Displays "Information based on your answers" with the calculated holiday entitlement
 */
export class ResultsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly entitlementResult: Locator;
  readonly yourAnswersSection: Locator;
  readonly startAgainLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Information based on your answers' });
    this.entitlementResult = page.locator('text=/The statutory entitlement for this pay period is/');
    this.yourAnswersSection = page.locator('text="Your answers"');
    this.startAgainLink = page.locator('a[href="/calculate-your-holiday-entitlement"]');
  }

  /**
   * Verify the page has loaded correctly
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }

  /**
   * Get the entitlement result text
   */
  async getEntitlementResult(): Promise<string | null> {
    return await this.entitlementResult.textContent();
  }

  /**
   * Get the full page content for assertion purposes
   */
  async getPageContent(): Promise<string> {
    return await this.page.textContent('body') || '';
  }

  /**
   * Verify a specific answer is displayed
   */
  async verifyAnswerDisplayed(question: string, answer: string): Promise<boolean> {
    const answerLocator = this.page.locator(`text="${question}"`).locator('..').locator(`text="${answer}"`);
    return await answerLocator.isVisible();
  }

  /**
   * Click "Change" link for a specific answer
   */
  async changeAnswer(questionText: string): Promise<void> {
    await super.changeAnswer(questionText);
  }

  /**
   * Click "Start again" to restart the journey
   */
  async clickStartAgain(): Promise<void> {
    await this.startAgainLink.click();
  }

  /**
   * Verify that statutory entitlement is displayed with expected hours/days
   */
  async verifyEntitlementContains(expectedText: string): Promise<boolean> {
    const content = await this.getPageContent();
    return content.includes(expectedText);
  }
}

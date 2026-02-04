import { Page, Locator } from '@playwright/test';

/**
 * Base Page Object - Contains common methods used across all pages
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Click on an element
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Fill a text input field
   */
  async fill(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  /**
   * Select a radio button by label text
   */
  async selectRadioByLabel(labelText: string): Promise<void> {
    await this.page.getByLabel(labelText, { exact: true }).click();
  }

  /**
   * Click the Continue button (common across GOV.UK pages)
   */
  async clickContinue(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get the page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Check if element is visible
   */
  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  /**
   * Get text content of an element
   */
  async getTextContent(locator: Locator): Promise<string | null> {
    return await locator.textContent();
  }

  /**
   * Accept cookies banner if present
   */
  async acceptCookies(): Promise<void> {
    const acceptButton = this.page.getByRole('button', { name: 'Accept additional cookies' });
    if (await acceptButton.isVisible({ timeout: 5000 }).catch(() => false)) {
      await acceptButton.click();
    }
  }

  /**
   * Reject cookies banner if present
   */
  async rejectCookies(): Promise<void> {
    const rejectButton = this.page.getByRole('button', { name: 'Reject additional cookies' });
    if (await rejectButton.isVisible({ timeout: 5000 }).catch(() => false)) {
      await rejectButton.click();
    }
  }

  /**
   * Click "Start again" link to restart the journey
   */
  async startAgain(): Promise<void> {
    await this.page.getByRole('link', { name: 'Start again' }).click();
  }

  /**
   * Click "Change" link for a specific answer
   */
  async changeAnswer(questionText: string): Promise<void> {
    const changeLink = this.page.locator(`text="${questionText}"`).locator('..').getByRole('link', { name: 'Change' });
    await changeLink.click();
  }
}

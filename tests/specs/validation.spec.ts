import { test, expect } from '@playwright/test';
import { HolidayCalculatorStartPage } from '../pages/HolidayCalculatorStartPage';
import { IrregularHoursPage } from '../pages/IrregularHoursPage';
import { LeaveYearStartPage } from '../pages/LeaveYearStartPage';
import { HoursWorkedPage } from '../pages/HoursWorkedPage';
import { EntitlementBasisPage } from '../pages/EntitlementBasisPage';
import { DaysWorkedPerWeekPage } from '../pages/DaysWorkedPerWeekPage';
import { WorkingPeriodPage } from '../pages/WorkingPeriodPage';
import { DateHelper } from '../utils/dateHelper';

/**
 * Test Suite: Validation and Error Handling
 * 
 * Comprehensive negative testing suite covering input validation, boundary violations, and error handling.
 * Tests: 6 (Empty hours, Empty days, Zero hours, Negative hours, Zero days, Invalid days boundary)
 * Coverage: Ensures application prevents invalid data submission and provides appropriate user feedback
 */
test.describe('Validation and Error Handling', () => {
  let startPage: HolidayCalculatorStartPage;
  let irregularHoursPage: IrregularHoursPage;
  let leaveYearStartPage: LeaveYearStartPage;
  let hoursWorkedPage: HoursWorkedPage;
  let entitlementBasisPage: EntitlementBasisPage;
  let daysWorkedPage: DaysWorkedPerWeekPage;
  let workingPeriodPage: WorkingPeriodPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    startPage = new HolidayCalculatorStartPage(page);
    irregularHoursPage = new IrregularHoursPage(page);
    leaveYearStartPage = new LeaveYearStartPage(page);
    hoursWorkedPage = new HoursWorkedPage(page);
    entitlementBasisPage = new EntitlementBasisPage(page);
    daysWorkedPage = new DaysWorkedPerWeekPage(page);
    workingPeriodPage = new WorkingPeriodPage(page);

    // Navigate to the calculator start page
    await startPage.navigate();
    
    // Handle cookie banner if present
    await startPage.rejectCookies();
  });

  test('[VAL-01] should reject empty hours worked field submission', async ({ page }) => {
    // Negative test: Submitting hours field without entering value
    // Expected: Validation error displayed, form submission blocked
    // Coverage: Required field validation for irregular hours flow
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await irregularHoursPage.answerIrregularHours(true);
    await page.waitForTimeout(2000);
    
    await leaveYearStartPage.completeLeaveYearStart(DateHelper.createDate(2, 2, 2026));
    await page.waitForTimeout(2000);
    
    await expect(hoursWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    // Attempt to continue without entering hours
    await hoursWorkedPage.continueButton.click();
    await page.waitForTimeout(2000);
    
    // Verify error message appears and user remains on same page
    await expect(hoursWorkedPage.pageHeading).toBeVisible(); // Still on hours page
    
    // Verify exact GOV.UK error message
    const errorMessage = await page.locator('.govuk-error-message').textContent();
    expect(errorMessage).toContain('Please answer this question');
  });

  test('[VAL-02] should reject empty days worked field submission', async ({ page }) => {
    // Negative test: Submitting days field without entering value
    // Expected: Validation error displayed, form submission blocked
    // Coverage: Required field validation for regular hours flow
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await irregularHoursPage.answerIrregularHours(false);
    await page.waitForTimeout(2000);
    
    await expect(entitlementBasisPage.pageHeading).toBeVisible();
    await entitlementBasisPage.selectEntitlementBasis('days');
    await page.waitForTimeout(2000);
    
    await expect(workingPeriodPage.pageHeading).toBeVisible();
    await workingPeriodPage.selectWorkingPeriod('full');
    await page.waitForTimeout(2000);
    
    await expect(daysWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    // Attempt to continue without entering days
    await daysWorkedPage.continueButton.click();
    await page.waitForTimeout(2000);
    
    // Verify error message appears and user remains on same page
    await expect(daysWorkedPage.pageHeading).toBeVisible(); // Still on days page
    
    // Verify exact GOV.UK error message
    const errorMessage = await page.locator('.govuk-error-message').textContent();
    expect(errorMessage).toContain('There are only 7 days in a week. Please check and enter a correct value.');
  });

  test('[VAL-03] should reject zero hours worked as invalid', async ({ page }) => {
    // Negative test: Zero hours boundary violation
    // Expected: Validation error - hours must be greater than 0
    // Coverage: Lower boundary validation for numeric input
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await irregularHoursPage.answerIrregularHours(true);
    await page.waitForTimeout(2000);
    
    await leaveYearStartPage.completeLeaveYearStart(DateHelper.createDate(2, 2, 2026));
    await page.waitForTimeout(2000);
    
    await expect(hoursWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await hoursWorkedPage.enterHoursWorked('0');
    await page.waitForTimeout(2000);
    await hoursWorkedPage.continueButton.click();
    await page.waitForTimeout(2000);
    
    // Verify validation blocks zero value
    await expect(hoursWorkedPage.pageHeading).toBeVisible(); // Still on hours page
    
    // Verify exact GOV.UK error message
    const errorMessage = await page.locator('.govuk-error-message').textContent();
    expect(errorMessage).toContain('You need to enter a number greater than 0');
  });

  test('[VAL-04] should reject negative hours worked as invalid', async ({ page }) => {
    // Negative test: Negative numeric value
    // Expected: Validation error or input prevention
    // Coverage: Invalid data type handling for numeric field
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await irregularHoursPage.answerIrregularHours(true);
    await page.waitForTimeout(2000);
    
    await leaveYearStartPage.completeLeaveYearStart(DateHelper.createDate(2, 2, 2026));
    await page.waitForTimeout(2000);
    
    await expect(hoursWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await hoursWorkedPage.enterHoursWorked('-10');
    await page.waitForTimeout(2000);
    await hoursWorkedPage.continueButton.click();
    await page.waitForTimeout(2000);
    
    // Verify validation blocks negative value
    await expect(hoursWorkedPage.pageHeading).toBeVisible(); // Still on hours page
    
    // Verify exact GOV.UK error message (same as zero hours validation)
    const errorMessage = await page.locator('.govuk-error-message').textContent();
    expect(errorMessage).toContain('You need to enter a number greater than 0');
  });

  test('[VAL-05] should reject zero days per week as invalid', async ({ page }) => {
    // Negative test: Zero days boundary violation
    // Expected: Validation error - days must be at least 1
    // Coverage: Lower boundary validation for days worked field
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await irregularHoursPage.answerIrregularHours(false);
    await page.waitForTimeout(2000);
    
    await expect(entitlementBasisPage.pageHeading).toBeVisible();
    await entitlementBasisPage.selectEntitlementBasis('days');
    await page.waitForTimeout(2000);
    
    await expect(workingPeriodPage.pageHeading).toBeVisible();
    await workingPeriodPage.selectWorkingPeriod('full');
    await page.waitForTimeout(2000);
    
    await expect(daysWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await daysWorkedPage.enterDaysWorked('0');
    await page.waitForTimeout(2000);
    await daysWorkedPage.continueButton.click();
    await page.waitForTimeout(2000);
    
    // Verify validation blocks zero days
    await expect(daysWorkedPage.pageHeading).toBeVisible(); // Still on days page
    
    // Verify exact GOV.UK error message (reuses 7-day validation for zero input)
    const errorMessage = await page.locator('.govuk-error-message').textContent();
    expect(errorMessage).toContain('There are only 7 days in a week. Please check and enter a correct value.');
  });

  test('[VAL-06] should reject 8+ days per week as invalid boundary', async ({ page }) => {
    // Negative test: Upper boundary violation (8 days exceeds 7-day week)
    // Expected: Validation error - maximum 7 days per week
    // Coverage: Upper boundary validation + business logic constraint
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await irregularHoursPage.answerIrregularHours(false);
    await page.waitForTimeout(2000);
    
    await expect(entitlementBasisPage.pageHeading).toBeVisible();
    await entitlementBasisPage.selectEntitlementBasis('days');
    await page.waitForTimeout(2000);
    
    await expect(workingPeriodPage.pageHeading).toBeVisible();
    await workingPeriodPage.selectWorkingPeriod('full');
    await page.waitForTimeout(2000);
    
    await expect(daysWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await daysWorkedPage.enterDaysWorked('8');
    await page.waitForTimeout(2000);
    await daysWorkedPage.continueButton.click();
    await page.waitForTimeout(2000);
    
    // Verify validation blocks > 7 days with exact GOV.UK error message
    await expect(daysWorkedPage.pageHeading).toBeVisible(); // Still on days page
    
    const errorMessage = await page.locator('.govuk-error-message').textContent();
    expect(errorMessage).toContain('There are only 7 days in a week. Please check and enter a correct value.');
  });
});

import { test, expect } from '@playwright/test';
import { HolidayCalculatorStartPage } from '../pages/HolidayCalculatorStartPage';
import { IrregularHoursPage } from '../pages/IrregularHoursPage';
import { EntitlementBasisPage } from '../pages/EntitlementBasisPage';
import { WorkingPeriodPage } from '../pages/WorkingPeriodPage';
import { DaysWorkedPerWeekPage } from '../pages/DaysWorkedPerWeekPage';
import { ResultsPage } from '../pages/ResultsPage';
import { FullYearScenarios, BoundaryValues } from '../fixtures/testData';

/**
 * Test Suite: Full Year Holiday Entitlement Calculations
 * 
 * Comprehensive suite covering different calculation methods and scenarios.
 * Tests: 4 (Standard days, Boundary values, Hours calculation, Granular methods)
 */
test.describe('Full Year Holiday Entitlement - Regular Hours', () => {
  let startPage: HolidayCalculatorStartPage;
  let irregularHoursPage: IrregularHoursPage;
  let entitlementBasisPage: EntitlementBasisPage;
  let workingPeriodPage: WorkingPeriodPage;
  let daysWorkedPage: DaysWorkedPerWeekPage;
  let resultsPage: ResultsPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    startPage = new HolidayCalculatorStartPage(page);
    irregularHoursPage = new IrregularHoursPage(page);
    entitlementBasisPage = new EntitlementBasisPage(page);
    workingPeriodPage = new WorkingPeriodPage(page);
    daysWorkedPage = new DaysWorkedPerWeekPage(page);
    resultsPage = new ResultsPage(page);

    // Navigate to the calculator start page
    await startPage.navigate();
    
    // Handle cookie banner if present
    await startPage.rejectCookies();
  });

  test('[FY-01] should calculate 28 days for standard 5-day week worker', async ({ page }) => {
    // Most common scenario - standard full-time 5-day week
    // Expected: 28 days statutory holiday entitlement
    // Coverage: Baseline calculation, most typical user journey
    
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
    await daysWorkedPage.completeDaysWorked('5');
    await page.waitForTimeout(2000);
    
    // Verify standard 28 days result
    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('28 days');
    expect(content).toContain('statutory entitlement');
  });

  test('[FY-02] should calculate 5.6 days for minimum boundary (1 day per week)', async ({ page }) => {
    // Boundary test: Minimum days per week (1 day)
    // Expected: 1/5 × 28 days = 5.6 days statutory entitlement
    // Coverage: Lower boundary equivalence partitioning
    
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
    await daysWorkedPage.completeDaysWorked('1');
    await page.waitForTimeout(2000);
    
    // Verify minimum boundary calculation
    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('5.6 days');
    expect(content).toContain('statutory entitlement');
  });

  test('[FY-03] should calculate 28 days for maximum boundary (7 days per week)', async ({ page }) => {
    // Boundary test: Maximum days per week (7 days)
    // Expected: Capped at 28 days statutory entitlement (max limit)
    // Coverage: Upper boundary + cap validation (7/5 × 28 = 39.2, but capped at 28)
    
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
    await daysWorkedPage.completeDaysWorked('7');
    await page.waitForTimeout(2000);
    
    // Verify maximum boundary capped at 28 days
    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('28 days');
    expect(content).toContain('statutory entitlement');
  });

  test('[FY-04] should calculate 16.8 days for part-time 3-day week worker', async ({ page }) => {
    // Part-time worker scenario - 3 days per week
    // Expected: 3/5 × 28 days = 16.8 days statutory entitlement
    // Coverage: Mid-range equivalence partitioning
    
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
    await daysWorkedPage.completeDaysWorked('3');
    await page.waitForTimeout(2000);
    
    // Verify part-time entitlement calculated
    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('16.8 days');
    expect(content).toContain('statutory entitlement');
  });
})

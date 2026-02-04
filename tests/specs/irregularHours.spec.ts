import { test, expect } from '@playwright/test';
import { HolidayCalculatorStartPage } from '../pages/HolidayCalculatorStartPage';
import { IrregularHoursPage } from '../pages/IrregularHoursPage';
import { LeaveYearStartPage } from '../pages/LeaveYearStartPage';
import { HoursWorkedPage } from '../pages/HoursWorkedPage';
import { ResultsPage } from '../pages/ResultsPage';
import { IrregularHoursScenarios } from '../fixtures/testData';

/**
 * Test Suite: Irregular Hours Holiday Entitlement Calculations
 * 
 * Comprehensive suite covering irregular hours workers scenarios.
 * Tests: 4 (Standard 45 hours, Minimum boundary, Maximum boundary, Granular methods)
 */
test.describe('Irregular Hours Holiday Entitlement', () => {
  let startPage: HolidayCalculatorStartPage;
  let irregularHoursPage: IrregularHoursPage;
  let leaveYearStartPage: LeaveYearStartPage;
  let hoursWorkedPage: HoursWorkedPage;
  let resultsPage: ResultsPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    startPage = new HolidayCalculatorStartPage(page);
    irregularHoursPage = new IrregularHoursPage(page);
    leaveYearStartPage = new LeaveYearStartPage(page);
    hoursWorkedPage = new HoursWorkedPage(page);
    resultsPage = new ResultsPage(page);

    // Navigate to the calculator start page
    await startPage.navigate();
    
    // Handle cookie banner if present
    await startPage.rejectCookies();
  });

  test('[IH-01] should calculate 5 hours for 45 hours worked (standard scenario)', async ({ page }) => {
    // Standard irregular hours scenario (12.07% formula: 45 × 0.1207 = 5.43 ≈ 5)
    // Leave year: Feb 2 2026 - Feb 1 2027
    // Coverage: Baseline irregular hours calculation
    
    await expect(startPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);

    await startPage.clickStartNow();
    await page.waitForTimeout(2000);

    await expect(irregularHoursPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await irregularHoursPage.answerIrregularHours(true);
    await page.waitForTimeout(2000);

    await expect(leaveYearStartPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await leaveYearStartPage.completeLeaveYearStart(new Date(2026, 1, 2));
    await page.waitForTimeout(2000);

    await expect(hoursWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await hoursWorkedPage.completeHoursWorked('45');
    await page.waitForTimeout(2000);

    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('statutory entitlement');
    expect(content).toContain('5 hours');
  });

  test('[IH-02] should calculate 0 hours for minimum boundary (1 hour worked)', async ({ page }) => {
    // Minimum boundary test: 1 hour worked in entire year (1 × 0.1207 = 0.12 ≈ 0)
    // Coverage: Lower boundary + zero entitlement edge case
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);

    await irregularHoursPage.answerIrregularHours(true);
    await page.waitForTimeout(2000);
    await leaveYearStartPage.completeLeaveYearStart(new Date(2026, 1, 2));
    await page.waitForTimeout(2000);
    await hoursWorkedPage.completeHoursWorked('1');
    await page.waitForTimeout(2000);

    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('statutory entitlement');
    expect(content).toContain('0 hours');
  });

  test('[IH-03] should calculate 12 hours for maximum realistic value (100 hours)', async ({ page }) => {
    // High value boundary test: 100 hours worked per year
    // Calculation: 12.07% of 100 hours = 12.07 hours ≈ 12 hours
    // Coverage: Upper boundary for irregular hours calculations
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);

    await irregularHoursPage.answerIrregularHours(true);
    await page.waitForTimeout(2000);
    await leaveYearStartPage.completeLeaveYearStart(new Date(2026, 1, 2));
    await page.waitForTimeout(2000);
    await hoursWorkedPage.completeHoursWorked('100');
    await page.waitForTimeout(2000);

    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('statutory entitlement');
    expect(content).toContain('12 hours');
  });

  test('[IH-04] should calculate 2 hours for part-time 20 hours worked', async ({ page }) => {
    // Part-time irregular hours worker - 20 hours per year (20 × 0.1207 = 2.41 ≈ 2)
    // Coverage: Mid-range equivalence partitioning for irregular hours
    
    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await expect(irregularHoursPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await irregularHoursPage.answerIrregularHours(true);
    await page.waitForTimeout(2000);
    
    await expect(leaveYearStartPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await leaveYearStartPage.completeLeaveYearStart(new Date(2026, 1, 2));
    await page.waitForTimeout(2000);
    
    await expect(hoursWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await hoursWorkedPage.completeHoursWorked('20');
    await page.waitForTimeout(2000);

    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('statutory entitlement');
    expect(content).toContain('2 hours');
  });
});

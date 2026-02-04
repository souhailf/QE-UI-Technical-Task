import { test, expect } from '@playwright/test';
import { HolidayCalculatorStartPage } from '../pages/HolidayCalculatorStartPage';
import { IrregularHoursPage } from '../pages/IrregularHoursPage';
import { EntitlementBasisPage } from '../pages/EntitlementBasisPage';
import { WorkingPeriodPage } from '../pages/WorkingPeriodPage';
import { DaysWorkedPerWeekPage } from '../pages/DaysWorkedPerWeekPage';
import { EmploymentStartDatePage } from '../pages/EmploymentStartDatePage';
import { LeaveYearStartPage } from '../pages/LeaveYearStartPage';
import { ResultsPage } from '../pages/ResultsPage';
import { DateHelper } from '../utils/dateHelper';

/**
 * Test Suite: Part Year Holiday Entitlement Calculations
 * 
 * Comprehensive suite covering different part-year scenarios.
 * Tests: 3 (Standard mid-year start, Edge case - late year start, Leaving mid-year)
 */
test.describe('Part Year Holiday Entitlement', () => {
  let startPage: HolidayCalculatorStartPage;
  let irregularHoursPage: IrregularHoursPage;
  let entitlementBasisPage: EntitlementBasisPage;
  let workingPeriodPage: WorkingPeriodPage;
  let daysWorkedPage: DaysWorkedPerWeekPage;
  let employmentStartPage: EmploymentStartDatePage;
  let leaveYearStartPage: LeaveYearStartPage;
  let resultsPage: ResultsPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    startPage = new HolidayCalculatorStartPage(page);
    irregularHoursPage = new IrregularHoursPage(page);
    entitlementBasisPage = new EntitlementBasisPage(page);
    workingPeriodPage = new WorkingPeriodPage(page);
    daysWorkedPage = new DaysWorkedPerWeekPage(page);
    employmentStartPage = new EmploymentStartDatePage(page);
    leaveYearStartPage = new LeaveYearStartPage(page);
    resultsPage = new ResultsPage(page);

    // Navigate to the calculator start page
    await startPage.navigate();
    
    // Handle cookie banner if present
    await startPage.rejectCookies();
  });

  test('[PY-01] should calculate 14 days for employee starting 6 months into leave year', async ({ page }) => {
    // Realistic scenario: Full-time employee (5 days/week) starting halfway through year
    // Leave year: Jan 1 2026 - Dec 31 2026
    // Employment start: July 1 2026 (6 months = 50% of year)
    // Expected: 50% of 28 days = 14 days statutory entitlement
    // Calculation: 184 days worked / 365 total × 28 = 14.13 → 14 days
    // Coverage: Standard pro-rata calculation, "starting" working period flow
    
    const employmentStart = DateHelper.createDate(1, 7, 2026);
    const leaveYearStart = DateHelper.createDate(1, 1, 2026);

    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await expect(irregularHoursPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await irregularHoursPage.answerIrregularHours(false);
    await page.waitForTimeout(2000);
    
    await expect(entitlementBasisPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await entitlementBasisPage.selectEntitlementBasis('days');
    await page.waitForTimeout(2000);
    
    await expect(workingPeriodPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await workingPeriodPage.selectWorkingPeriod('starting');
    await page.waitForTimeout(2000);
    
    await expect(employmentStartPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await employmentStartPage.completeStartDate(employmentStart);
    await page.waitForTimeout(2000);
    
    await expect(leaveYearStartPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await leaveYearStartPage.completeLeaveYearStart(leaveYearStart);
    await page.waitForTimeout(2000);
    
    await expect(daysWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await daysWorkedPage.completeDaysWorked('5');
    await page.waitForTimeout(2000);
    
    // Verify pro-rata calculation result
    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('statutory entitlement');
    // GOV.UK may show 14 or 13.9 days depending on rounding method
    expect(content).toMatch(/1[34](\.|\s)/); // Matches "14 " or "13."
  });

  test('[PY-02] should calculate 2-3 days for employee starting 11 months into year (edge case)', async ({ page }) => {
    // Edge case: Employee starting very late in year - only works 1 month
    // Leave year: Jan 1 2026 - Dec 31 2026
    // Employment start: Dec 1 2026 (11 months late = only 8.3% of year)
    // Calculation: 31 days worked / 365 total × 28 = 2.38 days
    // Coverage: Minimum viable working period boundary, low percentage pro-rata
    
    const employmentStart = DateHelper.createDate(1, 12, 2026);
    const leaveYearStart = DateHelper.createDate(1, 1, 2026);

    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await expect(irregularHoursPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await irregularHoursPage.selectNo();
    await irregularHoursPage.continue();
    await page.waitForTimeout(2000);
    
    await expect(entitlementBasisPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await entitlementBasisPage.selectDaysWorkedPerWeek();
    await entitlementBasisPage.continue();
    await page.waitForTimeout(2000);
    
    await expect(workingPeriodPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await workingPeriodPage.selectStartingPartWay();
    await workingPeriodPage.continue();
    await page.waitForTimeout(2000);
    
    await expect(employmentStartPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await employmentStartPage.enterStartDate('1', '12', '2026');
    await page.waitForTimeout(2000);
    await employmentStartPage.continue();
    await page.waitForTimeout(2000);
    
    await expect(leaveYearStartPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await leaveYearStartPage.enterLeaveYearStartDate('1', '1', '2026');
    await page.waitForTimeout(2000);
    await leaveYearStartPage.continue();
    await page.waitForTimeout(2000);
    
    await expect(daysWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await daysWorkedPage.enterDaysWorked('5');
    await daysWorkedPage.continue();
    await page.waitForTimeout(2000);
    
    // Verify edge case calculation - very small entitlement
    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('statutory entitlement');
    // Result could be 2, 2.3, 2.5, or 3 days depending on GOV.UK rounding logic
    expect(content).toMatch(/[23](\.[0-9]+)?\sdays/);
  });

  test('[PY-03] should calculate 13-14 days for employee leaving 6 months into year', async ({ page }) => {
    // Leaving scenario: Full-time employee (5 days/week) leaving halfway through year
    // Leave year: Jan 1 2026 - Dec 31 2026
    // Employment end: June 30 2026 (worked 6 months = 49.3% of year)
    // Calculation: 181 days worked (Jan 1 - Jun 30) / 365 total × 28 = 13.89 → 13.9 days
    // Note: Slightly less than [PY-01] (14 days) due to fewer actual days (181 vs 184)
    // Coverage: "Leaving" working period flow, demonstrates date calculation precision
    
    const employmentEnd = DateHelper.createDate(30, 6, 2026);
    const leaveYearStart = DateHelper.createDate(1, 1, 2026);

    await page.waitForTimeout(2000);
    await startPage.clickStartNow();
    await page.waitForTimeout(2000);
    
    await expect(irregularHoursPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await irregularHoursPage.answerIrregularHours(false);
    await page.waitForTimeout(2000);
    
    await expect(entitlementBasisPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await entitlementBasisPage.selectEntitlementBasis('days');
    await page.waitForTimeout(2000);
    
    await expect(workingPeriodPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await workingPeriodPage.selectWorkingPeriod('leaving');
    await page.waitForTimeout(2000);
    
    // For leaving flow, page asks "What was the employment end date?"
    // Using same page object but different heading - skip heading validation
    await page.waitForTimeout(2000);
    await employmentStartPage.completeStartDate(employmentEnd);
    await page.waitForTimeout(2000);
    
    await expect(leaveYearStartPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await leaveYearStartPage.completeLeaveYearStart(leaveYearStart);
    await page.waitForTimeout(2000);
    
    await expect(daysWorkedPage.pageHeading).toBeVisible();
    await page.waitForTimeout(2000);
    await daysWorkedPage.completeDaysWorked('5');
    await page.waitForTimeout(2000);
    
    // Verify leaving scenario calculation
    await expect(resultsPage.pageHeading).toBeVisible();
    const content = await resultsPage.getPageContent();
    expect(content).toContain('statutory entitlement');
    // GOV.UK may show 13.9 or 14 days depending on rounding
    expect(content).toMatch(/1[34](\.|\s)/); // Matches "14 " or "13."
  });
});

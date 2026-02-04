import { DateHelper } from '../utils/dateHelper';

/**
 * Test data scenarios for holiday entitlement calculator
 */

export interface TestScenario {
  description: string;
  data: {
    isIrregular?: boolean;
    leaveYearStart?: Date;
    hoursWorked?: string;
    entitlementBasis?: 'days' | 'hours' | 'annualised' | 'compressed' | 'shifts';
    workingPeriod?: 'full' | 'starting' | 'leaving' | 'both';
    daysPerWeek?: string;
    employmentStartDate?: Date;
  };
  expectedResult?: {
    contains: string[];
  };
}

/**
 * Common test dates
 */
export const TestDates = {
  // Leave year starts
  leaveYearStart2025: DateHelper.createDate(2, 2, 2025),
  leaveYearStart2024: DateHelper.createDate(1, 4, 2024),
  leaveYearStart2026: DateHelper.createDate(1, 2, 2026),
  
  // Employment start dates
  employmentStart2025: DateHelper.createDate(7, 2, 2025),
  employmentStartMidYear: DateHelper.createDate(15, 6, 2025),
  employmentStartRecent: DateHelper.createDate(1, 1, 2026),
  
  // Common dates
  today: DateHelper.getToday(),
};

/**
 * Test scenarios for irregular hours flow
 */
export const IrregularHoursScenarios: TestScenario[] = [
  {
    description: 'Calculate entitlement for irregular hours worker with 45 hours',
    data: {
      isIrregular: true,
      leaveYearStart: TestDates.leaveYearStart2025,
      hoursWorked: '45',
    },
    expectedResult: {
      contains: ['5 hours', 'statutory entitlement'],
    },
  },
  {
    description: 'Calculate entitlement for irregular hours worker with 20 hours',
    data: {
      isIrregular: true,
      leaveYearStart: TestDates.leaveYearStart2025,
      hoursWorked: '20',
    },
    expectedResult: {
      contains: ['statutory entitlement'],
    },
  },
  {
    description: 'Calculate entitlement for irregular hours worker with 100 hours',
    data: {
      isIrregular: true,
      leaveYearStart: TestDates.leaveYearStart2025,
      hoursWorked: '100',
    },
    expectedResult: {
      contains: ['statutory entitlement'],
    },
  },
];

/**
 * Test scenarios for regular hours - full year
 */
export const FullYearScenarios: TestScenario[] = [
  {
    description: 'Calculate entitlement for full-time 5-day week worker (full year)',
    data: {
      isIrregular: false,
      entitlementBasis: 'days',
      workingPeriod: 'full',
      daysPerWeek: '5',
    },
    expectedResult: {
      contains: ['28 days', 'statutory entitlement'],
    },
  },
  {
    description: 'Calculate entitlement for 7-day week worker (full year)',
    data: {
      isIrregular: false,
      entitlementBasis: 'days',
      workingPeriod: 'full',
      daysPerWeek: '7',
    },
    expectedResult: {
      contains: ['statutory entitlement'],
    },
  },
  {
    description: 'Calculate entitlement for part-time 3-day week worker (full year)',
    data: {
      isIrregular: false,
      entitlementBasis: 'days',
      workingPeriod: 'full',
      daysPerWeek: '3',
    },
    expectedResult: {
      contains: ['statutory entitlement'],
    },
  },
  {
    description: 'Calculate entitlement for 4-day week worker (full year)',
    data: {
      isIrregular: false,
      entitlementBasis: 'days',
      workingPeriod: 'full',
      daysPerWeek: '4',
    },
    expectedResult: {
      contains: ['statutory entitlement'],
    },
  },
];

/**
 * Test scenarios for part year calculations
 */
export const PartYearScenarios: TestScenario[] = [
  {
    description: 'Calculate entitlement for someone starting part way through the year',
    data: {
      isIrregular: false,
      entitlementBasis: 'days',
      workingPeriod: 'starting',
      daysPerWeek: '5',
      employmentStartDate: TestDates.employmentStart2025,
      leaveYearStart: TestDates.leaveYearStart2026,
    },
    expectedResult: {
      contains: ['statutory entitlement'],
    },
  },
  {
    description: 'Calculate entitlement for part-time worker starting mid-year',
    data: {
      isIrregular: false,
      entitlementBasis: 'days',
      workingPeriod: 'starting',
      daysPerWeek: '3',
      employmentStartDate: TestDates.employmentStartMidYear,
      leaveYearStart: TestDates.leaveYearStart2025,
    },
    expectedResult: {
      contains: ['statutory entitlement'],
    },
  },
];

/**
 * Validation test scenarios
 */
export const ValidationScenarios = {
  invalidDaysPerWeek: {
    zero: '0',
    negative: '-1',
    tooHigh: '10',
    decimal: '3.5',
  },
  invalidHours: {
    zero: '0',
    negative: '-10',
    veryHigh: '1000',
  },
  futureDates: {
    nextYear: DateHelper.addYears(DateHelper.getToday(), 2),
  },
};

/**
 * Boundary value test data
 */
export const BoundaryValues = {
  daysPerWeek: {
    minimum: '1',
    typical: '5',
    maximum: '7',
  },
  hoursWorked: {
    minimum: '1',
    typical: '37.5',
    high: '168', // Maximum hours in a week
  },
};

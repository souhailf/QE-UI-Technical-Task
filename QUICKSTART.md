# Quick Start Guide

## Install and Run Tests

```bash
# 1. Install dependencies
npm install

# 2. Install browsers
npx playwright install

# 3. Run all tests
npm test

# 4. View report
npm run report
```

## Common Commands

```bash
# Run tests with browser visible
npm run test:headed

# Run interactive UI mode
npm run test:ui

# Run specific suite
npm run test:irregular
npm run test:full-year
npm run test:part-year
npm run test:validation

# Run single browser
npm run test:chromium
```

## Test Files

- [`tests/specs/fullYear.spec.ts`](tests/specs/fullYear.spec.ts) - 4 tests (FY-01 to FY-04)
- [`tests/specs/irregularHours.spec.ts`](tests/specs/irregularHours.spec.ts) - 4 tests (IH-01 to IH-04)
- [`tests/specs/partYear.spec.ts`](tests/specs/partYear.spec.ts) - 3 tests (PY-01 to PY-03)
- [`tests/specs/validation.spec.ts`](tests/specs/validation.spec.ts) - 6 tests (VAL-01 to VAL-06)

**Total: 17 automated tests** (11 positive scenarios + 6 negative validations)

### Test Highlights
- ✅ Unique test IDs for traceability
- ✅ Boundary value analysis (1 day, 7 days, 0 hours, etc.)
- ✅ Exact GOV.UK error message validation
- ✅ Business logic verification (12.07% formula, pro-rata calculations)
- ✅ Testing methodology documented in test comments

See [`TEST_SUITE_README.md`](TEST_SUITE_README.md) for full documentation.

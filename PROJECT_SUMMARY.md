# Test Automation Suite - Project Summary

## Overview

Professional test automation suite for GOV.UK's Holiday Entitlement Calculator.  
**17 comprehensive tests** covering positive scenarios, boundary values, and negative testing.

## What's Delivered

### Test Coverage
| Suite | Tests | Test IDs | Focus |
|-------|-------|----------|-------|
| Full Year | 4 | FY-01 to FY-04 | Standard 5-day (28 days), boundary values (1/7), cap validation (7→28), part-time 3-day (16.8) |
| Irregular Hours | 4 | IH-01 to IH-04 | Standard 45h (5h), boundaries (1h→0, 100h→12), 12.07% formula, part-time 20h (2h) |
| Part Year | 3 | PY-01 to PY-03 | Starting 6mo (14d), edge 1mo (2-3d), leaving 6mo (13.9d) with pro-rata calculations |
| Validation | 6 | VAL-01 to VAL-06 | Empty fields, zero/negative, 8+ days boundary with exact GOV.UK error messages |

### Architecture
- **9 Page Object classes** (BasePage + 8 page-specific)
- **Test data fixtures** with reusable scenarios
- **Date helpers** for consistent date handling
- **TypeScript** throughout for type safety

### Configuration
- Chrome browser setup (Chromium)
- Sequential execution with visible browser


---

## 🚀 How to Use

### Quick Start (3 Commands)

```bash
# 1. Install dependencies
npm install

# 2. Install browsers
npx playwright install

# 3. Run all tests
npm test
```

### Common Commands

```bash
npm install                  # Install dependencies
npx playwright install chromium  # Install Chrome browser
npm test                     # Run all tests
npm run report              # View results
```

**Other commands:**
- `npm run test:headed` - Watch browser
- `npm run test:ui` - Interactive mode
- `npm run test:irregular` / `test:full-year` / etc. - Run specific suite

---
## Key Strengths

- ✅ **Comprehensive coverage** - 17 tests: 11 positive scenarios + 6 negative validations
- ✅ **Test IDs for traceability** - [FY-01], [IH-02], [PY-03], [VAL-04] format for test management
- ✅ **Exact error validation** - Captured actual GOV.UK error messages, not generic patterns
- ✅ **Testing methodology** - Boundary value analysis, equivalence partitioning documented in comments
- ✅ **Business logic verification** - 12.07% formula for irregular hours, pro-rata calculations
- ✅ **Page Object Model** - Maintainable, industry-standard architecture
- ✅ **Type-safe** - TypeScript throughout
- ✅ **Well-documented** - Clear code comments explaining coverage strategy

## What This Demonstrates

**Technical**: Playwright, TypeScript, Page Object Model, design patterns  
**QA**: Boundary analysis, equivalence partitioning, negative testing, exploratory approach  
**Professional**: Clean code, traceability, evidence-based testing, documentation

---

**Execution time**: ~3 minutes | **Test count**: 17 (11 positive + 6 negative) | **Browser**: Chrome (visible for demo)

See [TEST_SUITE_README.md](TEST_SUITE_README.md) for full details.
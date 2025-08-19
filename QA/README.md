# QA Automation for SmartPad Feedback App

## Setup Instructions
1. Install dependencies:
   ```bash
   npm install -D @playwright/test
   npx playwright install
   ```

2. Run tests:
   ```bash
   npx playwright test test_smartpad.spec.js
   ```

3. View results in terminal or HTML report:
   ```bash
   npx playwright show-report
   ```

## Included Files
- test_smartpad.spec.js -> Automated test cases (5 tests)
- results.txt -> Test run results with Pass/Fail status and reasons

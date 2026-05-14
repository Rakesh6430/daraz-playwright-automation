# Daraz Login Automation with Playwright

This project contains an automated login script for Daraz (Bangladesh) using Playwright and JavaScript.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

## Setup

1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Install Playwright browsers:
   ```bash
   npx playwright install chromium
   ```

## Configuration

Create a `.env` file in the root directory (one is already provided as a template) and add your Daraz credentials:

```env
DARAZ_EMAIL=your_email@example.com
DARAZ_PASSWORD=your_password
```

## Running the Tests

To run the login test:

```bash
npx playwright test
```

To see the test report:

```bash
npx playwright show-report
```

## Project Structure

- `tests/login.spec.js`: The main login automation script.
- `playwright.config.js`: Playwright configuration file.
- `.env`: Environment variables for credentials.
- `package.json`: Project dependencies and scripts.

## Note on Anti-Bot Measures

Daraz may employ anti-bot measures such as Captchas or IP blocking if multiple login attempts are made in a short period. This script is intended for educational purposes and should be used responsibly.

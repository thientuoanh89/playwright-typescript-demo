# Playwright TypeScript Demo

Portfolio-ready ecommerce UI automation demo using Playwright, TypeScript, Page Object Model, HTML reports, screenshots, traces, and GitHub Actions.

## Demo Site

Target: https://www.saucedemo.com

Sauce Demo is a public ecommerce testing site commonly used for login, cart, and checkout automation practice.

## Covered Scenario

- Login with a standard user
- Search/filter products by business rule
- Add product to cart
- Verify cart item
- Complete checkout
- Assert successful order confirmation

## Tech Stack

- Playwright
- TypeScript
- Page Object Model
- GitHub Actions
- HTML report
- Screenshot, trace, and video on failure

## Project Structure

```text
src/
  pages/
tests/
  checkout.spec.ts
playwright.config.ts
```

## Install

```bash
npm install
npx playwright install --with-deps chromium
```

## Run Tests

```bash
npm test
```

Run headed mode:

```bash
npm run test:headed
```

Open report:

```bash
npm run report
```

## CI/CD

GitHub Actions runs the test suite on pull requests, pushes to `main`, and manual dispatch. The workflow uploads the Playwright HTML report as an artifact.

## Portfolio Notes

This project demonstrates the ability to build a maintainable UI automation framework from scratch, including reusable page objects, stable assertions, CI execution, and failure diagnostics.

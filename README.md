![Playwright Tests](https://github.com/Remus0-7/playwright-qa-portfolio/actions/workflows/playwright.yml/badge.svg)

# Playwright E2E Test Automation Portfolio (SauceDemo)

An end-to-end (E2E) test automation framework built with **JavaScript** and **Playwright**, created for educational purposes and to demonstrate practical QA Automation skills using the **Page Object Model (POM)** design pattern and **CI/CD** integration.

Target application: [SauceDemo](https://www.saucedemo.com/)

---

## 🛠 Tech Stack & Architecture

- **Language:** JavaScript (Node.js)
- **Test Framework:** Playwright Test (`@playwright/test`)
- **Design Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions (automated test execution on push & pull requests)
- **Locator Strategy:** Resilient `data-test` attributes and semantic assertions

### Project Structure

```text
playwright-qa-portfolio/
├── .github/
│   └── workflows/
│       └── playwright.yml  # GitHub Actions CI/CD workflow configuration
├── pages/                  # Page Object classes encapsulating UI locators & actions
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                  # End-to-end test specifications
│   ├── login.spec.js       # Authentication scenarios (positive & negative)
│   ├── cart.spec.js        # Product catalog & shopping cart verification
│   └── checkout.spec.js    # Complete end-to-end purchase flow
├── playwright.config.js    # Playwright configuration
└── package.json            # Project dependencies & scripts
```

---

## 🔄 CI/CD Pipeline (GitHub Actions)

This repository includes an automated GitHub Actions workflow (.github/workflows/playwright.yml) that runs the full Playwright E2E test suite in a headless Linux environment on every push and pull_request to the main branch. After each run, the HTML test report is uploaded as a build artifact for debugging and review.

## ✅ Automated Test Scenarios

1. **Authentication (`login.spec.js`)**
   - Successful login with valid credentials (`standard_user`).
   - Validation of error messaging for a locked-out user (`locked_out_user`).
   - Validation of error messaging for invalid credentials.

2. **Shopping Cart (`cart.spec.js`)**
   - Adding an item (_Sauce Labs Backpack_) from the inventory page.
   - Verifying cart badge counter updates dynamically.
   - Validating item name and price inside the shopping cart.

3. **Checkout Flow (`checkout.spec.js`)**
   - Full end-to-end user journey from login to order completion.
   - Filling out customer shipping details and verifying total price calculation (`$32.39`).
   - Confirming order completion screen (`Thank you for your order!`).

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Remus0-7/playwright-qa-portfolio.git
   cd playwright-qa-portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

### Running Tests

- **Run all tests (headless mode):**

  ```bash
  npx playwright test
  ```

- **Run tests with visible browser (headed mode):**

  ```bash
  npx playwright test --headed
  ```

- **View HTML test report:**
  ```bash
  npx playwright show-report
  ```

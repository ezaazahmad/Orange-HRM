# Playwright Page Object Model (POM) Framework

Welcome to your structured end-to-end testing framework using **Playwright** and **TypeScript**! 

This project is configured specifically with the **Page Object Model (POM)** design pattern, built for testing an application like the OrangeHRM demo site.

---

## 📖 What is the Page Object Model (POM)?

The Page Object Model is an industry-standard design pattern in test automation. It helps create an abstraction layer between your test scripts (the "what") and the underlying UI logic (the "how").

### 🔹 Core Concepts
1. **Separation of Concerns**: Tests shouldn't contain long, messy UI selectors (`div > ul > li.active`). Instead, tests interact with clean "Page Objects" (e.g., `loginPage.login(user, pass)`).
2. **Reusability**: If an element locator or an action (like logging in) changes, you only update it in **one** place (the Page class), rather than across 50 different test files.
3. **Readability**: Tests read like human steps: "Go to login -> enter credentials -> expect dashboard."

---

## 📂 Project Structure

Here is how our POM framework is laid out:

```text
Orange-HRM/
├── config/                 # ⚙️ Configuration files
│   ├── enpoints.config.ts  # API endpoints configurations
│   ├── environment.config.ts # Environment settings (e.g., DEV, QA, PROD)
│   └── testData.config.ts  # Test data management
├── core/                   # 🧠 Core framework features
│   ├── base.fixture.ts     # Custom Playwright fixtures
│   └── env.helper.ts       # Environment variables loader and helper
├── pages/                  # 🏗️ Page Objects go here!
│   └── base.page.ts        # Base page holding common methods (navigate, wait)
├── tests/                  # 🧪 Test scripts go here!
├── utils/                  # 🛠️ Helper functions and constant values
│   ├── constants/          # Static values to avoid hardcoding
│   │   ├── messages.ts     # Expected UI validation messages
│   │   ├── roles.ts        # User roles definitions
│   │   ├── routes.ts       # Application routes and paths
│   │   └── selectors.ts    # Reusable shared locators
│   └── helpers/            # Reusable utility functions
│       ├── api.helper.ts   # Helper for API requests
│       └── file.helper.ts  # Helper for file operations
├── .env                    # 🔒 Environment variables file (ignored in git)
├── playwright.config.ts    # ⚙️ Playwright configuration (browsers, timeouts, reporters)
└── package.json            # 📦 Node.js dependencies and scripts
```

### Deep Dive into the folders and files:

1. **`config/`**: Contains configurations for different aspects of the test suite. Manage environments (QA, Stage), API endpoints, and dynamic test data all in one place.
2. **`core/`**: Houses the core foundation of the testing framework. `base.fixture.ts` allows you to create customized Playwright fixtures, and `env.helper.ts` helps manage environment variables securely.
3. **`pages/`**: The heart of the POM. Start by inheriting `base.page.ts` which encapsulates common Playwright page interactions. Create specific classes for each page here (e.g., `login.page.ts`).
4. **`tests/`**: Contains all your `.spec.ts` test files. These should be clean, readable, and mostly contain test logic and assertions.
5. **`utils/`**: Utilities to keep your code DRY (Don't Repeat Yourself).
   - **`constants/`**: Store hardcoded values like routes, user roles, static assertion messages, and complex CSS/XPath selectors.
   - **`helpers/`**: Common programmatic helpers for API interactions or file operations.
6. **`.env`**: A local file to store sensitive information like passwords or auth tokens. Not tracked by version control.

---

## 🚀 Getting Started

If you haven't fully initialized everything yet, run the following commands in the terminal:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright Browsers:** (Required for Playwright to work)
   ```bash
   npx playwright install
   ```

---

## 🏃‍♂️ How to Run Tests

Playwright provides powerful CLI commands to run your tests:

**Run all tests in headless mode (no UI):**
```bash
npx playwright test
```

**Run all tests in headed mode (watch the browser open):**
```bash
npx playwright test --headed
```

**Run a specific test file:**
```bash
npx playwright test tests/login.spec.ts
```

**Open the Playwright UI mode (Great for debugging!):**
```bash
npx playwright test --ui
```

**View the HTML Report after a run:**
```bash
npx playwright show-report
```

---

## 💡 Best Practices to keep in mind:

- **Keep Tests "Dumb":** Tests should only make assertions and call Page methods. Don't put element locators inside the `spec.ts` files.
- **Return Page Objects:** For advanced POM, a method like `loginPage.login()` could return `new DashboardPage(this.page)` so you can chain methods seamlessly.
- **Use meaningful Locators:** Avoid fragile XPath. Try using Playwright's specific locators like `page.getByRole()`, `page.getByText()`, or use stable unique identifiers.



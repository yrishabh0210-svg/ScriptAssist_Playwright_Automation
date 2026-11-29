# ScriptAssist – Playwright Automation

A web automation testing project built using **Playwright with TypeScript** and the **Page Object Model (POM)** design pattern.

## 📌 Project Overview

This project is created to automate functional testing of the **ScriptAssist CRM application** using Playwright and TypeScript.

The project covers important CRM workflows such as user login, application navigation, and lead management.

## 🛠️ Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Git
- GitHub
- GitHub Actions

## 📂 Project Structure

```text
ScriptAssist_Playwright_Automation/
│
├── Pages/
│   ├── LoginPage.ts
│   ├── HomePage.ts
│   └── LeadPage.ts
│
├── tests/
│   ├── login.spec.ts
│   └── example.spec.ts
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## 🧪 Automated Test Cases

### TC_001 – Verify Login

- Open the ScriptAssist CRM application
- Enter valid login credentials
- Verify successful login
- Navigate through CRM modules
- Verify application navigation

### TC_002 – Verify Lead Creation

- Navigate to the Leads module
- Click on Create Lead
- Enter lead details
- Save the lead
- Verify successful lead creation

## ⚙️ Playwright Configuration

The project is configured with:

- TypeScript
- Chromium
- Firefox
- WebKit
- Headed and Headless execution
- Screenshot on test failure
- Trace on first retry
- 60 seconds test timeout
- Single worker execution

## ▶️ How to Run the Project

### 1. Install Dependencies

```bash
npm install
```

### 2. Run All Tests

```bash
npx playwright test
```

### 3. Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### 4. Run a Specific Test

```bash
npx playwright test tests/login.spec.ts
```

### 5. Open HTML Test Report

```bash
npx playwright show-report
```

## 🔄 GitHub Actions

This project uses **GitHub Actions** for Continuous Integration (CI).

Whenever code is pushed to the GitHub repository, the configured workflow automatically installs dependencies and runs the Playwright test suite.

This helps to verify that the automation tests are working correctly after code changes.

## 🎯 Key Skills Demonstrated

- Manual Testing
- Test Case Design
- Functional Testing
- UI Automation
- Playwright
- TypeScript
- Page Object Model (POM)
- Locators
- Assertions
- Cross-Browser Testing
- Git & GitHub
- CI/CD
- GitHub Actions

## 👨‍💻 Author

**Rishabh Yadav**

QA Automation Tester

**Skills:** Playwright | TypeScript | Manual Testing | POM | Git | GitHub Actions
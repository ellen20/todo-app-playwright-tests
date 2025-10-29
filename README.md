# Todo App - Playwright E2E Tests

![Tests](https://github.com/ellen20/todo-app-playwright-tests/actions/workflows/tests.yml/badge.svg)

Automated end-to-end test suite for TodoMVC React application using Playwright and JavaScript.

## 🎯 Project Overview

This project demonstrates comprehensive E2E testing skills for a modern web application. The test suite validates all core functionality of a todo management application including CRUD operations, filtering, state management, and user interactions.

## ✨ Features Tested

- ✅ Add todo items with input validation
- ✅ Delete todo items
- ✅ Mark todos as complete/incomplete
- ✅ Multiple todo management
- ✅ Filter todos (All/Active/Completed)
- ✅ Toggle all todos at once
- ✅ Clear completed todos
- ✅ Empty state validation
- ✅ Input field validation
- ✅ Counter updates
- ✅ UI element visibility

## 🛠️ Tech Stack

- **Playwright** v1.40+
- **JavaScript** (ES6+)
- **Node.js** v18+
- **GitHub Actions** (CI/CD)

## 📦 Installation
```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/todo-app-playwright-tests.git
cd todo-app-playwright-tests

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## 🚀 Running Tests
```bash
# Run all tests
npx playwright test

# Run tests in UI mode (recommended for development)
npx playwright test --ui

# Run tests in headed mode (see browser)
npx playwright test --headed

# Run specific test
npx playwright test --grep "add todo item"

# Run tests in specific browser
npx playwright test --project=chromium
```

## 📊 Test Coverage

| Test Case | Status |
|-----------|--------|
| Add Todo Item | ✅ |
| Delete Todo Item | ✅ |
| Mark Todo Complete | ✅ |
| Add Multiple Todos | ✅ |
| Filter - Active | ✅ |
| Filter - Completed | ✅ |
| Filter - All | ✅ |
| Clear Completed | ✅ |
| Toggle All Todos | ✅ |
| Empty State | ✅ |
| Input Validation | ✅ |

**Total: 11 test cases | 60+ assertions**

## 📁 Project Structure
```
todo-app-playwright-tests/
├── tests/
│   └── todo.spec.js          # Main test file (11 tests)
├── .github/
│   └── workflows/
│       └── tests.yml         # CI/CD pipeline
├── .gitignore
├── package.json
├── playwright.config.js
└── README.md
```

## 🔍 Test Highlights

**Key Testing Techniques:**
- ✅ Page Object patterns with helper functions
- ✅ Data-testid selectors for stability
- ✅ Comprehensive assertions (visibility, state, count, text)
- ✅ Edge case testing (empty input, validation)
- ✅ State verification before and after actions
- ✅ Cross-browser testing ready

**Best Practices:**
- Descriptive test names
- Clear console logging with emojis
- Detailed comments explaining test steps
- Organized test structure
- Reusable helper functions

## 🌐 Test Site

Application Under Test: [TodoMVC React](https://todomvc.com/examples/react/dist/)

## 👨‍💻 Author

**Jingling Jin**
- QA Engineer with 3 years of experience
- Specializing in manual and automated testing
- Currently building test automation expertise

📧 jljin0524@gmail.com
📍 Houston, Texas

## 📝 Notes

This is a portfolio project demonstrating:
- Test automation skills with Playwright
- Clean, maintainable test code
- Professional testing practices
- CI/CD integration
- Comprehensive test coverage

## 🔄 CI/CD

Tests automatically run on:
- Every push to main branch
- Every pull request
- Multiple browser configurations

View workflow: `.github/workflows/tests.yml`

## 📄 License

This project is for educational and portfolio purposes.
```

---

## 2. .gitignore
```
# Dependencies
node_modules/

# Test results
test-results/
playwright-report/
playwright/.cache/

# Environment variables
.env
.env.local

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

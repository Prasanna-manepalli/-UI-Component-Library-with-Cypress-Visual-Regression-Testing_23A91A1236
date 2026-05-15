# UI Component Library with Cypress Visual Regression Testing

## Introduction

This project is a React-based UI component library with Cypress visual regression testing. It is built to keep UI elements consistent, reusable, and easy to verify across different screen sizes and states.

## Project Overview

The project includes reusable buttons, form controls, cards, and a modal dialog. A dedicated showcase page at /components displays all elements for testing and review. Cypress visual tests compare screenshots against baseline images to detect visual changes.

## Structure

```text
src/
  components/
    Button/
    Input/
    Textarea/
    Select/
    Checkbox/
    Radio/
    Card/
    Modal/
  pages/
    ComponentShowcase.js
cypress/
  e2e/visual/
  snapshots/
  support/
public/
Dockerfile
docker-compose.yml
cypress.config.js
package.json
.env.example
README.md
```

## Setup and Execution

### Local run

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

2. Start the app:
   ```bash
   npm start
   ```

3. Open the showcase page:
   ```text
   http://localhost:3000/components
   ```

### Docker run

1. Build the containers:
   ```bash
   docker-compose build
   ```

2. Start the services:
   ```bash
   docker-compose up -d
   ```

3. Open the app:
   ```text
   http://localhost:3003/components
   ```

4. Run Cypress visual tests:
   ```bash
   docker-compose exec cypress-visual-tests npx cypress run --spec "cypress/e2e/visual/**/*"
   ```

## Importance

Visual regression testing helps catch accidental UI changes early. It is useful for maintaining design consistency, reducing manual review work, and keeping component behavior predictable across browsers and viewports. Docker adds consistency by making the test environment repeatable.

## Conclusion

This project provides a practical example of building a component library and protecting it with automated visual testing. It is ready for local development, Docker execution, and CI/CD integration.

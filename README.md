# Selenium Testing Assignment - Node Authentication App

## Project Overview
This project is a login/signup authentication system made in Node.js and Express.  
For the Selenium assignment, I added full test automation using Mocha, Chai, and Selenium WebDriver with Page Object Model.

## Testing Purpose
Automation is added to quickly validate that login and signup behavior works correctly, including normal and edge-case inputs.  
Unit tests focus on validation rules and integration tests simulate real form interaction from browser.

## Tech Stack
- Node.js
- Express
- Mocha
- Chai
- Selenium WebDriver
- Jenkins

## Folder Structure
```text
f21-9269-A4-ST/
├── Jenkinsfile
├── app.js
├── package.json
├── .gitignore
├── src/
│   └── utils/
│       └── validators.js
├── tests/
│   ├── unit/
│   │   └── validation.test.js
│   ├── integration/
│   │   ├── login.test.js
│   │   └── signup.test.js
│   └── pages/
│       ├── BasePage.js
│       ├── LoginPage.js
│       └── SignupPage.js
├── controllers/
├── routes/
├── models/
└── views/
```

## How to Run
1. Install dependencies:
```bash
npm install
```

2. Run complete test suite:
```bash
npm test
```

3. Run unit tests only:
```bash
npm run test:unit
```

4. Run integration tests only:
```bash
npm run test:integration
```

5. Generate reports:
```bash
npm run test:report
```

## Test Summary Table
| Type | Count | Status |
| --- | ---: | --- |
| Unit Tests | 8 | Pass |
| Integration Tests | 17 | Pass |
| Total | 25 | Pass |

## Jenkins Pipeline Explanation
`Jenkinsfile` contains these pipeline stages:
1. Checkout Code
2. Install Dependencies
3. Run Unit Tests
4. Run Integration Tests
5. Generate Reports

Post-build actions:
- Show success or failure message
- Archive generated mochawesome reports

## Required Screenshots
Please attach these screenshots for assignment submission:
- Local terminal test output (all passing)
- Jenkins successful build
- Jenkins report artifacts page

## Submission Details
- GitHub repo: This repository  
- Video: Not uploaded in repository (video file formats are ignored in `.gitignore`)

## Author Info
- Name: Your Name  
- Submission date: 2026-04-15

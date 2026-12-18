# Accessibility Baseline & Repository Architecture Audit

## 1. Project Overview

This project documents an accessibility baseline audit of the Coimbatore City Municipal Corporation (CCMC) website and establishes a structured Python full-stack repository.

It includes:
- An accessibility audit report using Google Lighthouse.
- Manual keyboard accessibility testing.
- A modular frontend and Python backend architecture.
- A FastAPI health-check API.
- A frontend health-monitor interface.
- Automated backend testing using Pytest.
- Supporting screenshots and technical documentation.

## 2. Project Objectives

- Conduct an accessibility baseline audit using Lighthouse.
- Identify and document website accessibility issues.
- Perform manual keyboard accessibility testing.
- Establish a modular frontend and backend architecture.
- Implement a health-check API using FastAPI.
- Connect the frontend with the Python backend.
- Verify backend functionality using automated tests.
- Maintain clear technical documentation and evidence.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend interaction |
| Python | Backend development |
| FastAPI | REST API development |
| Uvicorn | Backend server |
| Pytest | Automated testing |
| FastAPI TestClient | API testing |
| http-server | Frontend development server |
| Git | Version control |

## 4. Repository Structure

```text
accessibility-architecture-audit/
│
├── client/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── server/
│   ├── requirements.txt
│   └── app/
│       ├── __init__.py
│       ├── main.py
│       ├── routes/
│       │   └── health.py
│       └── services/
│           └── health_service.py
│
├── docs/
│   ├── accessibility_audit.md
│   ├── accessibility-Audit-template.xlsx
│   ├── architecture.md
│   └── screenshots/
│
├── tests/
│   └── server/
│       └── test_health.py
│
├── .gitignore
├── README.md
└── pytest.ini
```

## 5. Prerequisites

Make sure the following tools are installed:

- Python
- Node.js and npm
- Visual Studio Code or another code editor
- Google Chrome for Lighthouse testing

## 6. Run the Project

### Step 1: Install Backend Dependencies

Open the project folder in VS Code and execute:

```powershell
.\.venv\Scripts\python.exe -m pip install -r server\requirements.txt
```

### Step 2: Start the Python Backend

Run the following command:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir server --reload
```

The backend server will run at:

`http://127.0.0.1:8000`

**Health Check Endpoint:**

`http://127.0.0.1:8000/health`

**API Documentation:**

`http://127.0.0.1:8000/docs`

### Step 3: Start the Frontend

Open a second terminal in VS Code and execute:

```powershell
npx http-server client -p 5500
```

The frontend will run at:

`http://127.0.0.1:5500`

Open the frontend in your browser and click the **Check Server Status** button to verify the backend connection.

The interface displays the backend response when the connection is successful and an error message if the request fails.

### Step 4: Run Automated Tests

Open another terminal and execute:

```powershell
.\.venv\Scripts\python.exe -m pytest tests\server\test_health.py -v
```

## 7. API Details

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks backend availability and returns its status |

**Sample API Response:**

```json
{
    "status": "online",
    "message": "Python backend is running successfully"
}
```

## 8. Test Results

The health-check API was tested successfully using Pytest and FastAPI TestClient.

- HTTP status code: 200
- API response validation: Passed
- Tests passed: 1
- Tests failed: 0

**Final Result: 1 passed**

Note: One dependency deprecation warning was reported during testing. It did not affect the test result.

## 9. Accessibility Audit Results

The CCMC website was evaluated using Lighthouse and manual keyboard testing.

| Lighthouse Category | Score |
|---|---:|
| Performance | 37 |
| Accessibility | 71 |
| Best Practices | 65 |
| SEO | 67 |

The audit identified accessibility concerns involving alternative text, iframe titles, link names, color contrast, heading hierarchy, list structure, and touch target size.

The navigation menu's keyboard accessibility requires further verification.

Refer to `docs/accessibility-audit.md` for the complete findings and recommendations.


## 10. Documentation and Evidence

The project documentation and audit evidence are available in the following locations:

- **Accessibility Audit Report:** `docs/accessibility_audit.md`
- **Accessibility Audit Excel Template:** `docs/accessibility-Audit-template.xlsx`
- **Repository Architecture:** `docs/architecture.md`
- **Audit and Testing Screenshots:** `docs/screenshots/`

The Excel template contains eight identified accessibility issues, their WCAG references, severity levels, user impacts, recommended fixes, assigned owners, and current status.

The screenshots provide evidence of the Lighthouse baseline, accessibility findings, keyboard testing, frontend-backend connection, API response, automated tests, and repository structure.


## 11. Future Improvements

- Expand automated API test coverage.
- Improve accessibility testing and evidence.
- Add additional backend API endpoints.
- Implement more accessibility validation checks.
- Improve frontend usability and accessibility.
- Extend the application with additional full-stack features.

## 12. Project Conclusion

This project establishes an initial accessibility baseline for the CCMC website and demonstrates the implementation of a modular Python full-stack application.

It combines accessibility evaluation, frontend-backend integration, REST API development, automated testing, and technical documentation in a single repository.

The project provides a foundation for future accessibility improvements and full-stack development enhancements.

---

**Project:** Accessibility Baseline & Repository Architecture Audit  
**Category:** Python Full-Stack Development Internship Project

## Task 3: Semantic HTML5 & Accessible Component Architecture

### Overview
Developed a multi-page Employee Management Dashboard using semantic HTML5 and accessibility best practices as part of the RabTech Academy Full Stack Web Development Internship.

### Pages Implemented
- Dashboard: Employee statistics, employee table, and employee registration form.
- Employees: Employee records and department information.
- Reports: Employee statistics and department summary.
- Settings: Profile and notification preferences.

### Technical Implementation
- Semantic HTML5 elements: header, nav, main, aside, section, article, and footer.
- Accessible navigation with skip links and ARIA labels.
- Accessible forms using labels, fieldsets, legends, and validation attributes.
- Semantic data tables using caption, thead, tbody, and scoped column headers.
- Native HTML dialog element for employee information.

### Accessibility and Validation
- All four HTML pages validated using the W3C Markup Validation Service.
- Zero HTML validation errors.
- Keyboard accessibility checks performed.
- Navigation tested across all four pages.

### Project Structure
```text
client/dashboard/
├── index.html
├── pages/
│   ├── employees.html
│   ├── reports.html
│   └── settings.html
├── components/
├── css/
│   └── style.css
└── js/
    ├── app.js
    └── components/
```

### Technologies Used
HTML5, Semantic HTML, ARIA, Accessibility Standards, W3C HTML Validator.
## Task 4: Responsive Design Tokens & Mobile-First CSS Architecture

### Features Implemented

- CSS custom properties for colors, typography, spacing, shadows, and border radius.
- Dark theme color variables.
- Responsive dashboard layout using CSS Grid and Flexbox.
- Responsive breakpoints for mobile, tablet, laptop, and desktop.
- Glassmorphism effects and card hover transitions.
- Responsive employee tables with horizontal scrolling inside table containers.
- Improved table header contrast in dark mode.
- Keyboard focus indicators.

### Responsive Testing

Tested the dashboard at the following viewport widths:

| Device | Width |
|---|---:|
| Mobile | 320px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1440px |

Screenshots are available in `docs/screenshots/`.
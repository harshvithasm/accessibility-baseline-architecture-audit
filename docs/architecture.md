# Repository Architecture

## 1. Project Overview

The Accessibility Architecture Audit project establishes an accessibility baseline for the Coimbatore City Municipal Corporation (CCMC) website and demonstrates a structured Python full-stack repository.

## 2. Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Python, FastAPI
- **API Server:** Uvicorn
- **Testing:** Pytest, FastAPI TestClient
- **Frontend Development Server:** http-server
- **Version Control:** Git

## 3. Repository Structure

```text
accessibility-architecture-audit/
├── client/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── server/
│   ├── requirements.txt
│   └── app/
│       ├── __init__.py
│       ├── main.py
│       ├── routes/
│       │   └── health.py
│       └── services/
│           └── health_service.py
├── docs/
│   ├── accessibility-audit.md
│   ├── architecture.md
│   └── screenshots/
├── tests/
│   └── server/
│       └── test_health.py
├── .gitignore
├── README.md
└── pytest.ini
```

## 4. Architecture Layers

### Frontend Layer
The frontend provides a health-monitor interface using HTML, CSS, and JavaScript. JavaScript sends a GET request to the backend API.
The frontend handles unsuccessful API responses and connection errors by displaying an appropriate error message to the user.

### API Layer
FastAPI exposes the `/health` endpoint through the route module.
The backend uses FastAPI CORS middleware to allow requests from the local frontend development server.

### Service Layer
The health service returns the backend status and message.

### Testing Layer
Pytest and FastAPI TestClient validate the API response and HTTP status code.

## 5. API Endpoint

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Returns backend health status |

## 6. Request Flow

1. The user clicks the Check Server Status button.
2. JavaScript sends a GET request to `/health`.
3. FastAPI routes the request to the health-check function.
4. The service returns the status data.
5. The frontend displays the response.

## 7. Testing

The health endpoint is tested using pytest and FastAPI TestClient.

Test coverage:
- Verifies that the `/health` endpoint returns HTTP 200.
- Verifies that the response contains the expected status and message.

Current result: **1 test passed, 0 failed**.

A deprecation warning was also reported by the installed testing dependencies; it did not affect the test result.

## 8. Accessibility Considerations

The frontend includes:
- Semantic HTML structure
- Accessible status announcements using `aria-live`
- Keyboard-visible focus styling
- A clear button label
- Structured headings
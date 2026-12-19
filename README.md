# Internship Portal Integration

A full-stack Internship Portal that allows users to browse internship opportunities, search and filter listings, and submit applications through a secure application form.

## Project Overview

This project integrates a responsive frontend with a Node.js and Express backend. Internship data is retrieved from an API, and submitted applications are validated and stored in an SQLite database.

## Features

### Frontend
- Responsive internship listing interface.
- Search internships by title, domain, and skills.
- Filter internships by domain.
- Dynamic internship dropdown.
- Application submission form.
- Client-side form validation.
- Loading, success, and error messages.

### Backend
- REST API built with Node.js and Express.
- Fetch internship listings.
- Submit internship applications.
- Server-side input validation.
- Check whether the selected internship exists.
- SQLite database integration.
- Prepared SQL statements for safer database operations.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Page structure |
| CSS | Styling and responsiveness |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API |
| SQLite | Database |
| better-sqlite3 | Database operations |
| Node.js Test Runner | Automated testing |

## Project Structure

```text
internship-portal-integration/
│
├── backend/
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── internshipController.js
│   │
│   ├── database/
│   │   ├── db.js
│   │   └── seed.js
│   │
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── internshipRoutes.js
│   │
│   ├── test/
│   │   └── application.test.js
│   │
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── data/
│   ├── index.html
│   ├── script.js
│   └── styles.css
│
├── tests/
│   └── application-tests.md
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/pritzz2411/internship-portal-integration.git
```

### 2. Navigate to the backend folder

```bash
cd internship-portal-integration/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
npm start
```

The application will run at:

`http://localhost:3000`

Open this URL in your browser to access the Internship Portal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Retrieve internship listings |
| GET | `/api/internships/:id` | Retrieve a specific internship |
| POST | `/api/applications` | Submit an internship application |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |

## Application Validation

The application submission API validates:

- All required fields.
- Applicant name length.
- Email address format.
- Phone number format.
- Selected internship ID.
- Cover letter length.
- Existence of the selected internship.

Invalid requests are rejected with appropriate HTTP status codes and error messages.

## Security Measures

- Server-side input validation.
- Prepared SQL statements to help prevent SQL injection.
- Parameterized database queries.
- Validation of selected internship records.
- Generic error messages for unexpected server errors.
- Sensitive and local files excluded through `.gitignore`.

## Testing

The project uses the built-in Node.js test runner.

Run automated tests from the backend directory:

```bash
npm test
```

### Automated Test Results

| Test Case | Result |
|---|---|
| Missing required fields | PASSED |
| Invalid email address | PASSED |
| Invalid phone number | PASSED |
| Short cover letter | PASSED |

**Test Summary:**
- Total tests: 4
- Passed: 4
- Failed: 0

Additional manual testing was performed for frontend and backend integration, form submission, search, and domain filtering.

See `tests/application-tests.md` for the test report.

## Project Status

**Completed – Secure Application Integration**

The frontend and backend have been successfully integrated. Internship listings can be retrieved through the API, and users can submit applications with server-side validation and database storage.

## Task 4 – Production-Ready Capstone

### Project Links

- **Live Application:** https://internship-portal-integration.onrender.com/
- **GitHub Repository:** https://github.com/pritzz2411/internship-portal-integration
- **Demo Video:**https://drive.google.com/file/d/1NXozIZJKaq75h58nvSvTbweQZYqfwMJC/view?usp=sharing

### Testing Evidence

- Automated tests: 4 passed, 0 failed.
- Health endpoint: Passed.
- Database readiness: Passed.
- Internship API: 5 records loaded.

### Deployment

Deployed using Render.

[GitHub – Internship Portal Integration](https://github.com/pritzz2411/internship-portal-integration)

---

Developed as part of the EdVyro Full Stack Development Internship.

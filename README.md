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

- All required

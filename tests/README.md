# Internship Portal Integration

A full-stack internship portal built using HTML, CSS, JavaScript, Node.js, Express, and SQLite.

## Features

- Displays internships fetched from the backend API.
- Search internships by title, domain, or skills.
- Filter internships by domain.
- Submit internship applications through a form.
- Validates application details on both frontend and backend.
- Displays loading, success, and error messages.
- Allows users to retry failed submissions.

## Project Structure

```text
internship-portal-integration/
├── backend/
│   ├── controllers/
│   ├── database/
│   ├── middleware/
│   ├── routes/
│   ├── test/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── styles.css
├── tests/
│   └── application-tests.md
└── README.md
```

## Technologies Used

- HTML, CSS, JavaScript
- Node.js
- Express.js
- SQLite
- Node.js built-in test runner

## Setup and Run

1. Open a terminal in the `backend` folder.
2. Install dependencies if they are not already installed:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open the application:

   `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/internships` | Fetch internships |
| POST | `/api/applications` | Submit an application |

## Security Measures

- Server-side validation of application fields.
- Email and phone number validation.
- Prepared SQL statements to prevent SQL injection.
- Checks that the selected internship exists.
- Generic error messages to avoid exposing internal server details.
- Frontend form validation.

## Testing

Automated backend validation tests use Node.js's built-in test runner.

Run tests from the `backend` folder:

```bash
npm test
```

The current test report records four passing tests covering missing fields, invalid email, invalid phone number, and short cover letters.

See `tests/application-tests.md` for the test report.
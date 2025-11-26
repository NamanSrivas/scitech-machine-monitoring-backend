# Scitech Machine Monitoring Backend

This is the backend API for the machine monitoring dashboard built with NestJS and JWT authentication.

## Setup

1. Install dependencies:
npm install



2. Run the development server:
npm run start:dev



3. The backend runs on http://localhost:4000

## Features

- JWT authentication (login endpoint)
- Protected machine data endpoints
- In-memory data store with temperature history
- CORS enabled for frontend integration

## API Endpoints

- `POST /auth/login` - Login with static credentials
- `GET /machines` - Get all machines (requires token)
- `GET /machines/:id` - Get machine details (requires token)
- `POST /machines/:id/update` - Update machine readings (requires token)

## Credentials

- Email: admin@example.com
- Password: password123

---

Feel free to reach out for questions!
# Secure Role-Based Authentication API

A secure Node.js Authentication API using Express, MongoDB, and HTTP-Only Cookies.

## Setup

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Variables:**
    Copy `.env.example` to `.env` and update the values:
    ```bash
    cp .env.example .env
    ```
    Make sure your MongoDB is running or update `MONGO_URI`.

3.  **Start Server:**
    ```bash
    npm start
    ```
    Server runs on port 5001 by default.

## Testing with cURL

You can test the API directly from your terminal.

**1. Register a User**
```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"secretpassword"}' \
  -c cookies.txt -v
```

**2. Login**
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"secretpassword"}' \
  -c cookies.txt -v
```

**3. Access Protected Route (Me)**
```bash
curl http://localhost:5001/api/auth/me \
  -b cookies.txt -v
```

**4. Logout**
```bash
curl http://localhost:5001/api/auth/logout \
  -b cookies.txt -c cookies.txt -v
```

## API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user profile | Private |
| GET | `/api/auth/logout` | Logout user | Private |
| GET | `/api/auth/admin` | Admin only route | Admin |


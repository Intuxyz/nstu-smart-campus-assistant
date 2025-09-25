# NSTU Portal

## Overview
The NSTU Portal is an integrated web application designed for Noakhali Science & Technology University. It provides functionalities for students, teachers, and administrators to access class routines and bus schedules through a user-friendly interface.

## Project Structure
The project is divided into two main parts: the backend and the frontend.

### Backend
- **Directory:** `backend/`
- **Technologies:** Node.js, Express, Knex.js
- **Key Files:**
  - `package.json`: Lists backend dependencies.
  - `.env`: Contains environment variables for database connections and secret keys.
  - `knexfile.js`: Configuration for Knex.js for database migrations and queries.
  - `src/app.js`: Initializes the Express application and sets up middleware.
  - `src/server.js`: Starts the server and listens on a specified port.
  - `src/controllers/authController.js`: Handles authentication-related requests.
  - `src/routes/auth.js`: Defines authentication routes.
  - `src/models/userModel.js`: Interacts with the database for user-related operations.
  - `src/db/index.js`: Initializes and exports the Knex instance for database operations.
  - `src/middleware/authMiddleware.js`: Contains middleware for authentication.
  - `migrations/001_create_users_table.js`: Migration script for creating the users table.

### Frontend
- **Directory:** `frontend/`
- **Technologies:** HTML, CSS, JavaScript
- **Key Files:**
  - `package.json`: Lists frontend dependencies.
  - `public/index.html`: Main HTML file for the frontend application.
  - `src/css/style.css`: CSS styles for the frontend application.
  - `src/js/auth.js`: JavaScript functions for handling user authentication.
  - `pages/dashboard.html`: HTML template for the user dashboard.

## Setup Instructions

### Backend Setup
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file and configure your database connection settings.
4. Run migrations to set up the database:
   ```
   npx knex migrate:latest
   ```
5. Start the backend server:
   ```
   node src/server.js
   ```

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Open `public/index.html` in a web browser to access the application.

## Usage
- Users can log in as students, teachers, or administrators.
- After logging in, users will be redirected to their respective dashboards.

## Database Seeding
To seed the database with initial user data, run the following command in the `backend` directory:
```
npx knex seed:run
```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.
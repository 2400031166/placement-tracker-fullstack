# Pathway — Job Application Tracker

A full-stack job application tracker with a React interface, Spring Boot REST API, and MySQL persistence.

## Requirements

- Java 17+
- Maven 3.9+
- Node.js 20.19+ and npm
- Docker Compose (or a local MySQL 8.4 server)

## Run locally

1. Choose a local-only database password and export it for both the database container and Spring:

   ```sh
   read -rsp "Local database password: " DB_PASSWORD
   printf '\n'
   export DB_PASSWORD SPRING_DATASOURCE_PASSWORD="$DB_PASSWORD"
   ```
2. Start MySQL:

   ```sh
   docker compose up -d mysql
   ```

3. Start the API in a separate terminal (with `DB_PASSWORD` set):

   ```sh
   cd backend
   mvn spring-boot:run
   ```

   The API uses `jdbc:mysql://localhost:3306/placement_tracker`. Override the connection with `DB_URL` and `DB_USER` as needed.

4. Start the React development server in another terminal:

   ```sh
   cd frontend
   npm install
   npm run dev
   ```

   Open the local URL printed by Vite. API requests are proxied to the backend on port 8080.

## Features

- Add applications with a company, role, application date, and optional notes.
- Search and filter the application list.
- Track statuses: Applied, Interview, Offer, Rejected, and Withdrawn.
- Delete applications and see pipeline summary counts.

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/applications` | List applications, newest first |
| `POST` | `/api/applications` | Create an application |
| `PATCH` | `/api/applications/{id}/status` | Update an application's status |
| `DELETE` | `/api/applications/{id}` | Delete an application |

Run backend tests with `cd backend && mvn test`, and build the frontend with `cd frontend && npm run build`.

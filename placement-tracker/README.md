# CampusTrack – Placement Tracker

A student placement tracking MVP built with React, Spring Boot, and MySQL. It includes job listing/search, student applications, application status tracking, dashboard metrics, and a demo job-posting form.

## Requirements
- Java 17 or later
- Maven 3.8+
- Node.js 18+ and npm
- MySQL 8+

## 1. Set up MySQL
Start MySQL and create the database:

```sql
CREATE DATABASE placement_tracker;
```

Default local configuration is `root` / `root`. If your MySQL password differs, set environment variables before starting the backend:

Windows PowerShell:
```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

## 2. Run backend
Open a terminal in `backend`:

```bash
mvn spring-boot:run
```
Backend: http://localhost:8080

## 3. Run frontend
Open another terminal in `frontend`:

```bash
npm install
npm run dev
```
Open the Vite URL, normally http://localhost:5173.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/jobs` | List jobs |
| GET | `/api/jobs?search=java` | Search jobs |
| POST | `/api/jobs` | Create a job |
| PUT | `/api/jobs/{id}` | Update a job |
| DELETE | `/api/jobs/{id}` | Delete a job |
| GET | `/api/applications?email=student@example.com` | List a student's applications |
| POST | `/api/applications` | Apply to a job |
| PATCH | `/api/applications/{id}/status` | Update application status |
| GET | `/api/dashboard` | Dashboard counts |

Example apply request:
```json
{"studentName":"Ravi","studentEmail":"ravi@example.com","jobId":1}
```
Example status request:
```json
{"status":"Shortlisted"}
```
Allowed statuses: Applied, Shortlisted, Interview, Selected, Rejected.

## Notes
- This is a learning/portfolio MVP, not a production-ready system.
- The UI's demo job-posting form is open; add Spring Security, JWT authentication, authorization, pagination, and tests before production use.
- The frontend currently uses a demo student identity. Change the name and email in the source or browser local storage as needed.
- JPA creates the tables automatically on first run. `database/schema.sql` contains an optional sample job insert.

## GitHub upload
Create an empty GitHub repository, then from this project folder:
```bash
git init
git add .
git commit -m "Build CampusTrack placement tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/placement-tracker.git
git push -u origin main
```

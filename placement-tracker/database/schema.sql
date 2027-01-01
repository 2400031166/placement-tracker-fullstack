CREATE DATABASE IF NOT EXISTS placement_tracker;
USE placement_tracker;
-- Spring Data JPA creates and updates the jobs and applications tables automatically.
-- Optional sample job data (insert after the backend has started once):
INSERT INTO jobs (company, role, location, job_type, package_lpa, deadline, description)
VALUES ('DTCC', 'Software Engineer Intern', 'Hyderabad', 'Internship', 8.0, '2027-03-31', 'Work on software engineering projects and problem solving.');

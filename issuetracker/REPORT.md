# Mini Issue Tracker – Report

## Overview
The Mini Issue Tracker is a simple issue management application consisting of a Spring Boot backend, an Angular frontend, and a PostgreSQL database. The system allows users to create issues, view a list of all issues, and update the status of existing issues. It is fully containerized using Docker and Docker Compose for easy deployment.

---

## Features Completed

### Backend (Spring Boot + PostgreSQL)
- **Create Issue** – `POST /issues`
- **List Issues** – `GET /issues`
- **Update Issue Status** – `PUT /issues/{id}`
- Entity: `Issue(id, title, description, status, createdAt)`
- Uses JPA/Hibernate for persistence
- Connected to PostgreSQL via JDBC
- CORS enabled to allow frontend requests

### Frontend (Angular + Nginx)
- **Create Issue Form**
- **Issue List Table**
- **Status Dropdown** to update issue status
- Automatic table refresh after status update
- API integration with backend via `/api` proxy in `nginx.conf`

### AI Assistant (Optional Feature)
- Implemented a simple keyword-based assistant in the Create Issue form.
- Analyzes issue title and description to suggest a status:
  - **In Progress** if it finds urgency/problem keywords (`urgent`, `crash`, `bug`, etc.)
  - **Closed** if it finds completion keywords (`fixed`, `resolved`, `done`, etc.)
  - **Open** if no keywords match
- Users can apply the suggestion manually or it auto-applies on submit if they haven’t selected a status.

### Deployment
- **Dockerfiles** for backend and frontend
- **Nginx** serves Angular build and proxies `/api` requests to backend
- **Docker Compose** runs three services:
  - `db` (Postgres)
  - `backend` (Spring Boot)
  - `frontend` (Angular + Nginx)
- Single command to start everything:  
  ```bash
  docker compose up --build

Architecture

[Angular Frontend (Nginx)] ---> [/api/* proxy] ---> [Spring Boot Backend] ---> [PostgreSQL DB]

Frontend served on http://localhost:4200

Backend API on http://localhost:8080

Frontend /api routes are proxied to backend via Nginx

Database runs in an isolated Docker container, accessed by backend through internal network

[Angular Frontend (Nginx)] ---> [/api/* proxy] ---> [Spring Boot Backend] ---> [PostgreSQL DB]
Frontend served on http://localhost:4200

Backend API on http://localhost:8080

Frontend /api routes are proxied to backend via Nginx

Database runs in an isolated Docker container, accessed by backend through internal network

How to Run
Clone repository

bash
Copy
Edit
git clone <repo-url>
cd <repo-folder>
Run with Docker Compose

bash
Copy
Edit
docker compose up --build
Access application

Frontend: http://localhost:4200

Backend API: http://localhost:8080/issues



Notes / Limitations
No authentication/authorization (per assignment scope)

AI assistant uses a static keyword list (no machine learning)

Frontend and backend currently run on separate containers; scaling and CI/CD pipelines can be added in future work
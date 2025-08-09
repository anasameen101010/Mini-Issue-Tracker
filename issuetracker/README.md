# 🐞 Mini Issue Tracker

A simple issue management system built with **Spring Boot**, **Angular**, and **PostgreSQL** — containerized using **Docker** and **Docker Compose**.

---

## 📌 Features

### Backend (Spring Boot + PostgreSQL)
- Create, list, and update issues via REST API
- Entity: `Issue(id, title, description, status, createdAt)`
- Uses JPA/Hibernate for persistence
- CORS enabled for frontend communication

### Frontend (Angular + Nginx)
- Create Issue Form
- Issue List Table with status update dropdown
- Instant refresh after updates
- API proxying to backend via `nginx.conf`

### AI Assistant (Optional)
- Suggests issue status based on keywords in the title/description:
  - **In Progress** – urgency/problem keywords
  - **Closed** – completion keywords
  - **Open** – default
- Automatically applies suggestion if no status is selected

---

## 🛠️ Architecture

[Angular Frontend (Nginx)] ---> [/api/* proxy] ---> [Spring Boot Backend] ---> [PostgreSQL DB]

yaml
Copy
Edit

---

## 🚀 Getting Started

### 1️⃣ Clone repository
```bash
git clone <repo-url>
cd <repo-folder>
2️⃣ Build & Run with Docker Compose
bash
Copy
Edit
docker compose up --build
3️⃣ Access the Application
Frontend → http://localhost:4200

Backend API → http://localhost:8080/issues

📂 Project Structure
bash
Copy
Edit
/backend           # Spring Boot API
/frontend          # Angular app
/docker-compose.yml
/screenshots       # UI and API output screenshots


⚠️ Limitations
No authentication/authorization

AI assistant uses simple keyword matching (no ML)

Future improvement: Add pagination, search, CI/CD
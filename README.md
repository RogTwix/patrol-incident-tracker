# Patrol Incident Tracker

Patrol Incident Tracker is a full-stack application for recording and managing patrol incidents. Its Angular client uses a Spring Boot REST API backed by H2 locally or PostgreSQL with the `prod` profile.

## Tech Stack

- Java 17, Spring Boot 3.4
- Angular 22, TypeScript
- PostgreSQL 16, H2
- Maven Wrapper 3.3.4 (Maven 3.9.9), npm, Docker Compose

## Project Structure

```text
.
├── backend/
│   ├── .mvn/wrapper/                  # Maven Wrapper configuration
│   ├── mvnw, mvnw.cmd                 # Unix and Windows launchers
│   └── src/main/
│       ├── java/com/patrolincidenttracker/
│       │   ├── config/CorsConfig.java
│       │   └── incident/              # Controller, service, repository, entity, DTO, enums, seeder
│       └── resources/
│           ├── application.yml        # Default H2 configuration
│           └── application-prod.yml   # PostgreSQL configuration
├── frontend/
│   └── src/app/
│       ├── app.ts                     # Dashboard state and actions
│       ├── dispatch-dashboard.html
│       ├── dispatch-dashboard.css
│       ├── incident-api.service.ts
│       └── incident.model.ts
└── docker-compose.yml                 # PostgreSQL service
```

## REST API

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/incidents` | List incidents; optional `?status=OPEN`, `IN_PROGRESS`, or `RESOLVED` |
| `GET` | `/api/incidents/{id}` | Get an incident |
| `POST` | `/api/incidents` | Create an incident |
| `PUT` | `/api/incidents/{id}` | Update an incident |
| `DELETE` | `/api/incidents/{id}` | Delete an incident |

## Run Locally: H2

Requires Java 17+, Node.js, and npm. Run the backend and frontend in separate PowerShell terminals from the repository root.

Backend:

```powershell
Set-Location .\backend
.\mvnw.cmd spring-boot:run
```

Frontend:

```powershell
Set-Location .\frontend
npm install
npm start
```

## Run Locally: PostgreSQL

Requires Docker Desktop. Start PostgreSQL from the repository root:

```powershell
docker compose up -d
```

Run the backend with the `prod` profile in a second terminal:

```powershell
Set-Location .\backend
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=prod"
```

Run the frontend in another terminal:

```powershell
Set-Location .\frontend
npm install
npm start
```
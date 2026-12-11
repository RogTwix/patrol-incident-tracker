# Patrol Incident Tracker Backend

Requires Java 17+ and Maven 3.9+. The default local profile uses an in-memory H2 database and does not require Docker.

From the repository root, run the backend in PowerShell:

```powershell
Set-Location .\backend
mvn spring-boot:run
```

The API listens at `http://localhost:8080`. Three sample incidents are added at startup when the database is empty. H2 is in-memory, so data is reset when the application stops.

To run with PostgreSQL instead, start the root Compose service:

```powershell
Set-Location ..
docker compose up -d
Set-Location .\backend
mvn spring-boot:run "-Dspring-boot.run.profiles=prod"
```

Stop PostgreSQL from the repository root with `docker compose down`.

## Endpoints

- `GET /api/incidents` and optional `?status=OPEN`, `?status=IN_PROGRESS`, or `?status=RESOLVED`
- `GET /api/incidents/{id}`
- `POST /api/incidents`
- `PUT /api/incidents/{id}`
- `DELETE /api/incidents/{id}`

Incident JSON uses `priority` values `LOW`, `MEDIUM`, `HIGH` and `status` values `OPEN`, `IN_PROGRESS`, `RESOLVED`. If omitted, priority defaults to `MEDIUM` and status defaults to `OPEN`. The title is required. CORS is enabled for `http://localhost:4200`.
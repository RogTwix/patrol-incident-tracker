# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

# Patrol Incident Tracker Frontend

Requires Node.js and npm. The Angular app connects to the backend at `http://localhost:8080/api/incidents`.

From the repository root in PowerShell:

```powershell
Set-Location .\frontend
npm install
npm start
```

Open `http://localhost:4200`. Start the backend separately for incident data and actions.

Run the production build with `npm run build`, or unit tests with `npm test`.


# EstimAPT Frontend

Frontend application for the **Chișinău apartment price estimation
platform**. Built as part of the bachelor's thesis project at the
Technical University of Moldova (Faculty of Computers, Informatics,
and Microelectronics).

The application lets a user fill in the seven attributes of an
apartment (surface area, rooms, floor, total floors, construction
year, city sector, condition) and receive a price-per-square-metre
estimate, together with a 90% confidence interval and the individual
predictions of the underlying XGBoost and CatBoost models.

## Tech stack

- React 18 + TypeScript
- Vite as the build tool
- Tailwind CSS for styling
- React Router for navigation
- React Hook Form + Zod for form validation
- TanStack Query for server-state management
- Recharts for the analytics dashboard
- MSW for development-time API mocking

## Getting started

### Prerequisites

| Component | Minimum version |
|-----------|-----------------|
| Node.js   | 20.x or newer   |
| npm       | 10.x or newer   |

### Installation

```bash
git clone <repository_url>
cd apartment-estimator-frontend
npm install
```

### Configuration

Copy `.env.example` to `.env` and adjust the values:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Base URL of the backend REST API. |
| `VITE_USE_MOCKS` | Set to `true` to use MSW mocks instead of the real backend. |
| `VITE_DEV_PORT` | Override for the Vite dev-server port. |

### Run the dev server

```bash
npm run dev
```

The application will be available at <http://localhost:5173>.

### Production build

```bash
npm run build
npm run preview
```

The static bundle is emitted into `dist/`.

## Project structure

```
src/
├── components/   # Shared presentational components (Navbar, etc.)
├── pages/        # Route-level page components
├── schemas/      # Zod schemas (also serve as TypeScript type sources)
├── services/     # API service modules (one function per backend endpoint)
└── App.tsx       # Routing tree
```

## Pages

| Route               | Component             | Purpose                                      |
|---------------------|-----------------------|----------------------------------------------|
| `/`                 | `HomePage`            | Landing page with hero and feature cards.    |
| `/register`         | `RegisterPage`        | Email + password sign-up form.               |
| `/verify`           | `VerifyPage`          | Six-digit email verification code.           |
| `/login`            | `LoginPage`           | Email + password login form.                 |
| `/estimate`         | `EstimateFormPage`    | Apartment attributes form (7 fields).        |
| `/estimate/result`  | `EstimateResultPage`  | Price prediction and 90% CI.                 |
| `/analytics`        | `DashboardPage`       | Sector-level charts and KPIs.                |
| `/methodology`      | `MethodologyPage`     | Plain-language description of the model.     |

## License

This project is part of an academic thesis. All rights reserved.

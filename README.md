# FinTrack — Full-Stack Finance Tracker

University-grade Software Engineering project: **React + TypeScript** frontend
(this folder) and a **Spring Boot + MySQL + JWT** backend (`/backend`).

## Repository layout
```
fintrack/
├── src/                    # React app (Vite + Tailwind + shadcn/ui)
├── backend/                # Spring Boot REST API (see backend/README.md)
├── package.json
└── README.md
```

## How frontend & backend communicate
- The React app reads `VITE_API_URL` at build time.
- When set, the store (`src/store/finance-store.tsx`) hydrates from the API on
  load and mirrors writes (transactions, budgets, notifications) to it.
- When **unset**, the app runs fully offline against `localStorage` + mock data
  — useful for design preview / Vercel demos without a live backend.
- Auth uses JWT stored in `localStorage` under `fintrack:token` and sent as
  `Authorization: Bearer …`.

## Files to create / know first
1. `backend/pom.xml` — Maven dependencies
2. `backend/src/main/resources/application.properties` — DB + JWT config
3. `backend/src/main/java/com/fintrack/FintrackApplication.java` — entry point
4. `backend/src/main/java/com/fintrack/security/SecurityConfig.java` — JWT chain
5. Per-feature folders: `user/`, `transaction/`, `budget/`, `notification/`, `dashboard/`
6. `src/lib/api.ts` — frontend HTTP client

## Run locally

### 1. Backend
```bash
cd backend
./mvnw spring-boot:run
# or, no MySQL needed:
./mvnw spring-boot:run -Dspring-boot.run.profiles=h2
```

### 2. Frontend
```bash
npm install
echo "VITE_API_URL=http://localhost:8080" > .env.local
npm run dev
# open http://localhost:5173
```
First run: register a user via the API (`POST /api/auth/register`) or seeded
account `demo@fintrack.com` / `password123`, then save the returned `token`:
```js
localStorage.setItem("fintrack:token", "<paste token>")
```

## Deploy
- **Frontend → Vercel**: import the repo, set env var `VITE_API_URL` to your
  backend URL, framework preset *Vite*, build `npm run build`, output `dist`.
- **Backend → Railway / Render / Fly / your VM**: set env vars
  `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, `CORS_ORIGINS` (= your Vercel URL),
  build `./mvnw -DskipTests package`, run `java -jar target/*.jar`.
- Use a managed MySQL (PlanetScale, Railway MySQL, AWS RDS) and point
  `spring.datasource.url` at it.

See [`backend/README.md`](backend/README.md) for the full API reference.

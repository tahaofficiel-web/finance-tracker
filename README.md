# FinTrack

FinTrack is a modern full-stack finance tracking web application built for managing personal income, expenses, budgets, and financial analytics.

The project combines a responsive React frontend with a Java Spring Boot backend and MySQL database integration.

---

## 1) Feature overview

* Financial dashboard with real-time statistics
* Income and expense management
* Budget planning by category
* Expense analytics and category reports
* Notification system
* Dynamic charts and data visualization
* Responsive user interface
* REST API integration
* JWT-based backend authentication
* LocalStorage fallback mode for frontend preview/demo

---

## 2) Tech stack

### Frontend

* React 18
* TypeScript
* Vite
* Tailwind CSS
* shadcn/ui
* Recharts

### Backend

* Java 17
* Spring Boot 3
* Spring Security
* Spring Data JPA
* JWT Authentication

### Database

* MySQL
* H2 Database (development/testing)

### Tools & Deployment

* Git & GitHub
* Vercel (frontend deployment)
* Render/Railway compatible backend deployment
* Maven

---

## 3) Web technologies concepts used

### Frontend technologies

* Component-based UI architecture using React
* Responsive web design using Tailwind CSS
* Client-side routing
* Dynamic state management
* API communication using fetch requests
* LocalStorage persistence

### Backend technologies

* RESTful API development
* MVC architecture
* JWT security system
* Database persistence with JPA/Hibernate
* Cross-Origin Resource Sharing (CORS) configuration

---

## 4) Quick start

### Frontend

```bash
npm install
npm run dev
```

Default local URL:

```text
http://localhost:5173
```

---

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

Or run with H2 database:

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=h2
```

Backend default URL:

```text
http://localhost:8080
```

---

## 5) Environment variables

Frontend `.env.local`

```env
VITE_API_URL=http://localhost:8080
```

Backend `application.properties`

```properties
app.jwt.secret=your-secret-key
app.jwt.expiration-ms=86400000
```

---

## 6) Project structure

```text
fintrack/
├── src/                         # React frontend
│   ├── components/              # UI components
│   ├── pages/                   # Application pages
│   ├── store/                   # State management
│   ├── lib/                     # API and utility logic
│   └── hooks/                   # React hooks
│
├── backend/                     # Spring Boot backend
│   ├── budget/
│   ├── dashboard/
│   ├── notification/
│   ├── security/
│   ├── transaction/
│   └── user/
│
├── public/
├── package.json
└── README.md
```

---

## 7) Application architecture

### Frontend flow

1. User interacts with React dashboard
2. Frontend sends API requests
3. Backend processes business logic
4. MySQL stores and retrieves data
5. Results are returned as JSON

### Backend architecture

The backend follows layered MVC architecture:

* Entity → database models
* Repository → database access
* Service → business logic
* Controller → REST API endpoints

---

## 8) Database structure

Main database tables:

* users
* transactions
* budgets
* notifications

Relationships are managed using JPA entities and foreign keys.

---

## 9) Security implementation

The application uses JWT (JSON Web Token) authentication.

Security features:

* password hashing with BCrypt
* protected API endpoints
* stateless authentication
* Spring Security filter chain

---

## 10) Deployment

### Frontend

Deployed using Vercel.

### Backend

Can be deployed using:

* Render
* Railway
* Fly.io

---

## 11) Educational purpose

This project was developed as a university-level project combining concepts from:

* Web Technologies
* Software Engineering
* Java Programming
* Database Systems

The project demonstrates:

* frontend development
* backend API development
* database integration
* authentication systems
* responsive UI design
* full-stack application architecture

---

## 12) Future improvements

Possible future extensions:

* Full login/register UI
* Multi-user support
* Export reports to PDF
* Dark/light themes
* Cloud database deployment
* Mobile application version






















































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

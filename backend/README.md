# FinTrack Backend (Spring Boot + MySQL + JWT)

REST API powering the FinTrack React frontend. Layered MVC architecture:
`Entity → Repository → Service → Controller`.

## Stack
- Java 17, Spring Boot 3.3
- Spring Web, Spring Data JPA, Spring Security
- MySQL 8 (H2 in-memory profile available for quick demos)
- JWT (jjwt 0.12)
- Maven

## Folder structure
```
backend/
├── pom.xml
└── src/main/
    ├── java/com/fintrack/
    │   ├── FintrackApplication.java       # @SpringBootApplication entry point
    │   ├── config/CorsConfig.java         # Allowed origins for the React app
    │   ├── security/                      # JWT filter, service, SecurityConfig
    │   ├── user/                          # User entity + AuthController (login/register/me)
    │   ├── transaction/                   # Entity, Repository, Service, Controller
    │   ├── budget/                        # CRUD for monthly budgets
    │   ├── notification/                  # User notifications
    │   └── dashboard/                     # Aggregated stats + reports
    └── resources/
        ├── application.properties         # MySQL + JWT config
        ├── application-h2.properties      # Optional in-memory profile
        ├── schema.sql                     # Reference DDL
        └── data.sql                       # Sample seed data
```

## Database setup (MySQL)
```sql
CREATE DATABASE fintrack CHARACTER SET utf8mb4;
CREATE USER 'fintrack'@'localhost' IDENTIFIED BY 'fintrack';
GRANT ALL ON fintrack.* TO 'fintrack'@'localhost';
```
Then export credentials (or edit `application.properties`):
```
export DB_USER=fintrack
export DB_PASSWORD=fintrack
export JWT_SECRET=replace-with-a-long-random-string
export CORS_ORIGINS=http://localhost:5173
```

## Run
```
cd backend
./mvnw spring-boot:run            # or: mvn spring-boot:run
```
No MySQL handy? Use the in-memory profile:
```
./mvnw spring-boot:run -Dspring-boot.run.profiles=h2
```
Server boots on `http://localhost:8080`.

## REST API
All `/api/**` endpoints (except `/api/auth/**`) require `Authorization: Bearer <token>`.

| Method | Path | Description |
|---|---|---|
| POST | `/api/auth/register` | `{email,password,name}` → `{token,user}` |
| POST | `/api/auth/login` | `{email,password}` → `{token,user}` |
| GET  | `/api/users/me` | Current profile |
| PUT  | `/api/users/me` | Update name / country / monthlyIncome |
| GET  | `/api/transactions?from=YYYY-MM-DD&to=YYYY-MM-DD` | List |
| POST | `/api/transactions` | Create |
| PUT  | `/api/transactions/{id}` | Update |
| DELETE | `/api/transactions/{id}` | Delete |
| GET/POST/PUT/DELETE | `/api/budgets[/{id}]` | Budget CRUD |
| GET  | `/api/notifications` | List |
| PATCH | `/api/notifications/{id}` | `{read:true}` |
| POST | `/api/notifications/read-all` | Mark all read |
| GET  | `/api/dashboard/stats?from&to` | `{income,expenses,balance,count}` |
| GET  | `/api/reports/by-category?from&to` | `{category: total}` |

### Quick test
```
curl -X POST http://localhost:8080/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"me@x.com","password":"pw12345","name":"Me"}'
```
# 🔥 GymPro — Gym Management System

Full-stack Gym Management System built with **Spring Boot** (backend) and **React.js** (frontend).

---

## 🚀 Features

- **Authentication** — JWT-based login with 3 roles: Admin, Trainer, Member
- **Member Management** — Add, view, activate/deactivate members
- **Trainer Management** — Manage trainer accounts
- **Subscription Plans** — Monthly, Quarterly, Half-Yearly, Yearly plans with pricing
- **Subscriptions** — Assign plans to members, track payments, auto-expire
- **Diet Plans** — Create nutrition plans with meals (calories, macros), assign to members
- **Workout Routines** — Create exercise routines by day/muscle group, assign to members
- **Attendance** — Check-in/out tracking with history
- **Announcements** — Post announcements to all, members, or trainers
- **Dashboard** — Live stats: attendance, revenue, active subscriptions
- **Payment Tracking** — Records payment history per subscription

---

## 🏗️ Project Structure

```
gym-management/
├── backend/          ← Spring Boot (Java 17)
│   └── src/main/java/com/gym/
│       ├── config/       ← Security config, DataSeeder
│       ├── controller/   ← REST Controllers
│       ├── dto/          ← Data Transfer Objects
│       ├── entity/       ← JPA Entities
│       ├── exception/    ← Global Exception Handler
│       ├── repository/   ← JPA Repositories
│       ├── security/     ← JWT Filter, UserDetailsService
│       └── service/      ← Business Logic
└── frontend/         ← React.js (v18)
    └── src/
        ├── api/          ← Axios API calls
        ├── components/   ← Shared components (Layout)
        ├── context/      ← AuthContext
        └── pages/        ← All page components
```

---

## ⚙️ Setup & Run

### Prerequisites
- Java 17+
- Node.js 18+
- Maven 3.8+

### Backend

```bash
cd backend
mvn spring-boot:run
```
Server starts at **http://localhost:8080**

H2 Console: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:gymdb`
- Username: `sa` | Password: *(empty)*

### Frontend

```bash
cd frontend
npm install
npm start
```
App starts at **http://localhost:3000**

---

## 🔑 Demo Credentials

| Role    | Email              | Password    |
|---------|--------------------|-------------|
| Admin   | admin@gym.com      | admin123    |
| Trainer | trainer@gym.com    | trainer123  |
| Member  | member@gym.com     | member123   |

---

## 📡 API Endpoints

| Method | Endpoint                          | Description              | Role       |
|--------|-----------------------------------|--------------------------|------------|
| POST   | `/api/auth/login`                 | Login                    | Public     |
| POST   | `/api/auth/register`              | Register user            | Public     |
| GET    | `/api/users/members`              | List all members         | Admin/Trainer |
| GET    | `/api/users/trainers`             | List all trainers        | Admin      |
| PUT    | `/api/users/{id}`                 | Update user              | Auth       |
| GET    | `/api/subscriptions/plans`        | List active plans        | Auth       |
| POST   | `/api/subscriptions/plans`        | Create plan              | Admin      |
| POST   | `/api/subscriptions`              | Create subscription      | Admin      |
| GET    | `/api/subscriptions/expiring`     | Get expiring subs        | Admin      |
| GET    | `/api/diet-plans`                 | All diet plans           | Admin      |
| POST   | `/api/diet-plans`                 | Create diet plan         | Admin/Trainer |
| GET    | `/api/workout-routines`           | All routines             | Admin      |
| POST   | `/api/workout-routines`           | Create routine           | Admin/Trainer |
| POST   | `/api/attendance/checkin/{id}`    | Check in member          | Auth       |
| GET    | `/api/attendance/today`           | Today's attendance       | Admin/Trainer |
| GET    | `/api/dashboard/stats`            | Dashboard statistics     | Admin/Trainer |
| GET    | `/api/announcements`              | Active announcements     | Auth       |
| POST   | `/api/announcements`              | Post announcement        | Admin      |

---

## 🗄️ Database

Uses **H2 in-memory** by default (auto-seeds demo data on startup).

For **MySQL**, update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/gymdb
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update
```

---

## 🛠️ Tech Stack

**Backend:** Spring Boot 3.2, Spring Security, JWT, Spring Data JPA, H2/MySQL, Lombok, Maven

**Frontend:** React 18, React Router 6, Axios, Recharts, React Hot Toast

---

## 📦 Build for Production

```bash
# Build frontend
cd frontend && npm run build

# Build backend JAR
cd backend && mvn clean package

# Run JAR (serves API only; deploy frontend separately or configure static serving)
java -jar target/gym-management-1.0.0.jar
```

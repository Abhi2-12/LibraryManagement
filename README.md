# Library Management System

A full-stack library app: a **Spring Boot REST API** with MySQL and a **React** frontend.
Users can register, log in, browse and search books, and borrow or return them.
Admins can add, edit and delete books.

## Features

- User registration with validation (duplicate username and email are rejected)
- Passwords stored as BCrypt hashes
- Role-based access: `USER` (browse, borrow, return) and `ADMIN` (manage books)
- Book CRUD, search by title and author, borrow and return
- Centralised error handling and input validation
- Swagger / OpenAPI documentation
- Role-based React dashboards

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 4, Spring Security, Spring Data JPA |
| Database | MySQL 8 |
| Frontend | React 19, Vite |
| Build | Maven (wrapper included) |

## Prerequisites

- JDK 21
- MySQL 8
- Node.js 20+ and npm

## Setup

### 1. Database

```bash
mysql -u root -p -e "source db/schema.sql"
```

### 2. Backend (http://localhost:8080)

PowerShell:

```powershell
cd api
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your_mysql_password"
.\mvnw spring-boot:run
```

macOS / Linux:

```bash
cd api
export DB_USERNAME=root DB_PASSWORD=your_mysql_password
./mvnw spring-boot:run
```

API docs: http://localhost:8080/swagger-ui.html

### 3. Frontend (http://localhost:5173)

```bash
cd frontend
npm install
npm run dev
```

### 4. Create an admin

New accounts always get the `USER` role. Register in the app, then promote yourself:

```sql
UPDATE library_users SET role = 'ADMIN' WHERE username = 'your_username';
```

## Project structure

```
api/        Spring Boot backend (controller, service, repository, model, dto, config)
frontend/   React + Vite frontend
db/         SQL schema
```

## Roadmap

- [ ] Token-based authentication (JWT) and logout
- [ ] Forgot / reset password by email
- [ ] Rate limiting and security hardening
- [ ] Docker and deployment

## Earlier versions

This project grew in phases. The console and JDBC versions are kept on the
`phase-1-oop` to `phase-3-authentication` branches.

## Author

Md. Anamul Hassan Abhi, [@Abhi2-12](https://github.com/Abhi2-12)
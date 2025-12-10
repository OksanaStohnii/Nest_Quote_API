# 📘 Quotes API — NestJS + JWT + Swagger + TypeORM

A RESTful API built with NestJS, featuring:

- Quotes CRUD
- Users CRUD
- JWT Authentication
- DTO validation
- Password hashing with bcrypt
- SQLite database with TypeORM
- Swagger documentation
- Unit tests for UsersService

This is a learning-oriented project, structured like a real production backend.

## 🚀 Technologies

- NestJS
- TypeORM
- SQLite
- Passport.js / JWT
- Class Validator & Transformer
- Swagger (OpenAPI)
- Jest (Unit Tests)

## 📦 Installation & Running

### 1. Install dependencies

```bash
npm install
```

### 2. Start the server (development)

```bash
npm run start:dev
```

### 3. Swagger documentation

Once the app is running, visit:

```bash
http://localhost:3000/api
```

### 4. Run tests

```bash
npm test
```

## 🔐 Authentication

Most routes are protected with JWT.  
To access protected endpoints:

1. Create a user via `POST /users`
2. Login via `POST /login`
3. Use the returned `access_token` as `Bearer <token>` in Authorization header

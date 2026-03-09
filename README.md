# Backend Boilerplate

A robust, scalable backend boilerplate built with Express.js, Prisma, and TypeScript. This project provides a solid foundation for building RESTful APIs with pre-configured security, validation, database connections, and a standardized response format.

## Features

- **TypeScript Standard**: Fully typed for better Developer Experience and error prevention.
- **Express.js**: Fast, unopinionated, minimalist web framework.
- **Prisma ORM**: Next-generation Node.js and TypeScript ORM. Out-of-the-box support for PostgreSQL (default).
- **Zod Validation**: Schema-based validation for all incoming requests.
- **Security**: Pre-configured with Helmet, CORS, and Express Rate Limit.
- **JWT Authentication**: Built-in login/register logic with Role-Based Access Control (RBAC).
- **Standardized Responses**: All payloads are formatted using `snake_case` keys.
- **Unified Query System**: Out-of-the-box support for Pagination, Sorting, and Filtering via query parameters.

## Prerequisites

- **Node.js**: v18 or later.
- **Database**: PostgreSQL (or MySQL / MongoDB).

## Setup & Run

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Setup environment variables:**
   Create a `.env` file in the root based on `.env.example` (or configure inline). Ensure you set `DATABASE_URL` and `JWT_SECRET`.
   ```bash
   DATABASE_URL="postgresql://user:password@localhost:5432/db_name?schema=public"
   JWT_SECRET="your_secret_key"
   PORT=3000
   ```
3. **Run database migrations:**
   ```bash
   npm run prisma:migrate
   ```
4. **Generate Prisma Client:**
   ```bash
   npm run prisma:generate
   ```
5. **Start the development server:**
   ```bash
   npm run dev
   ```

## Database Agnosticism

By default, the boilerplate is configured for **PostgreSQL**. To switch to MySQL or MongoDB:
1. Open `prisma/schema.prisma`.
2. Change the `provider` in the `datasource` block:
   ```prisma
   datasource db {
     provider = "mysql" // or "mongodb"
   }
   ```
3. Update the `DATABASE_URL` in your `.env` file to match the connection string format of your chosen database.

## Architecture & API Standards

- **Routing and Versioning**: APIs are versioned under `src/api/v1`. Feature modules (like User/Auth) have their own route definitions mounted there.
- **Error Handling**: A global error handler catches and formats errors consistently:
  ```json
  {
    "status": "error",
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "errors": []
  }
  ```
- **Query Parser**: You can paginate, sort, and filter endpoints easily. Example:
  `GET /api/v1/users?page=1&limit=10&sort=-createdAt&filter[role]=USER`

## Available Commands

- `npm run dev`: Starts the server in watch mode using Nodemon.
- `npm run build`: Compiles TypeScript down to standard CommonJS.
- `npm start`: Runs the compiled build in production mode.
- `npm run prisma:studio`: Opens the Prisma data browser tool.

---
*Generated as a boilerplate reference.*

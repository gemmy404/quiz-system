# Quiz System

A comprehensive Quiz Management System built with NestJS and MongoDB that provides functionality for creating quizzes, managing questions, submitting answers, and tracking user submissions.

---

## Features
- Create and manage quizzes
- Add multiple questions to quizzes
- Submit answers and track submissions
- View quiz submissions and user answers

---

## Configuration

Create a `.env` file in the root directory:

```env
DATABASE_URL=mongodb://localhost:27017/quiz-system
PORT=3000
```
---

## API Endpoints

Access the interactive API documentation at: `http://localhost:3000/api-docs`

Below is the Swagger UI interface showing all available endpoints:

![API Endpoints](system-endpoints.png)

---

## Project Structure

```
quiz-system/
├── postman-collection/
├── src/
│   ├── common/
│   ├── quiz/
│   ├── quiz-submission/
│   ├── app.module.ts
│   └── main.ts
├── .env
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── nest-cli.json
├── package.json
├── package-lock.json
└── README.md
```
---

## Tech Stack

- **Framework:** NestJS
- **Database:** MongoDB
- **ODM:** Mongoose
- **API Documentation:** Swagger/OpenAPI
- **Language:** TypeScript

---

⭐ If you found this project helpful, please consider giving it a star!
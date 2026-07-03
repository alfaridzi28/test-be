# Library Management Backend API (Test Case)

This is a backend REST API for a Library Management System, built with **NestJS**, **TypeScript**, and **SQLite**. 
This project was created to fulfill the backend technical test requirements.

## 🚀 Technologies Used
- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** SQLite (File-based, no setup required)
- **ORM:** TypeORM
- **API Documentation:** Swagger

---

## 📦 How to Run the Project (Local Development)

Follow these steps to run the project on your local machine. You **do not** need to install MySQL or PostgreSQL, as this project uses a local SQLite database (`database.db`) for maximum convenience during testing.

### 1. Prerequisites
Make sure you have Node.js installed on your system. 
- Node.js (v16.x or higher recommended)

### 2. Clone the Repository
```bash
git clone <your-repository-url>
cd test-backend
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Application
Start the server in development mode:
```bash
npm run start:dev
```
*Note: TypeORM will automatically synchronize the database tables on startup. The database file `database.db` will be used to store all data locally.*

---

## 📚 API Documentation (Swagger)

Once the application is running, you can access the interactive API documentation and test the endpoints directly from your browser:

👉 **[http://localhost:3000/api](http://localhost:3000/api)**

### Available Endpoints:
- **`GET /books`** - Get all available books (excluding borrowed ones)
- **`GET /members`** - Get all members with their total borrowed books
- **`POST /borrowing`** - Borrow a book (includes penalty & limit validations)
- **`POST /borrowing/return`** - Return a book (automatically calculates penalty if > 7 days)

---

## 🧠 Algorithmic Test Answers
The answers for the algorithmic test section (Reverse Alphabet, Longest Word, Query Match, Matrix Diagonal) can be found in the **`algoritma/`** folder at the root of this project.

To run the algorithmic tests, you can use `ts-node` or compile them.
For example:
```bash
npx ts-node algoritma/1-reverse-alphabet.ts
```

---

## 🏗️ Architecture & Patterns Used
- **Domain-Driven Design (DDD) principles:** The codebase is separated into modules (`books`, `members`, `borrowing`) containing specific Controllers, Services, and DTOs.
- **DTOs & Validation:** Request payloads are strictly validated using `class-validator`.
- **Global Exception Handling:** Clean and consistent error responses.

---

## 🛠️ Recommended VS Code Extensions for Reviewers

Since this project uses a local SQLite database file (`database.db`), you can easily view the tables and data directly inside Visual Studio Code without installing heavy database management software.

1. Open the Extensions view in VS Code (`Ctrl+Shift+X` or `Cmd+Shift+X`).
2. Search for and install **SQLite Viewer** (by Florian Klampfer).
3. Once installed, simply click on the `database.db` file in the VS Code Explorer to view the tables (`books`, `members`, `borrowing`) and their respective data interactively.

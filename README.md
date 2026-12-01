# Online Examination Management System

A full-stack web application developed as an academic project to manage online examinations, student participation, question management, answer submissions and examination results.

The system consists of an Angular frontend and an ASP.NET Core Web API backend connected to a SQL Server database.

## 🚀 Project Overview

The application provides separate workflows for examination administrators, staff and students. Administrators can manage academic information and examinations, students can attend scheduled examinations, and staff can review submitted answer sheets and enter marks.

## ✨ Key Features

### Administration
- User management
- Department and subject management
- Answer type management
- User login and password update
- User profile management

### Examination Management
- Create and manage examinations
- Configure examination date and duration
- Add and manage questions
- Support text-based and multiple-choice question types
- Configure question options and marks
- View examination details

### Student Examination
- View examinations associated with the student's department
- Start scheduled examinations
- Navigate between questions
- Track answer progress
- Countdown examination timer
- Fullscreen examination interface
- Browser tab-switch detection
- Submit answers through the API

### Results and Evaluation
- View submitted answer sheets
- Staff evaluation and manual mark entry
- Calculate examination totals
- View student examination results
- Filter results by student and subject

### Additional Functionality
- User profile image upload
- Dashboard components and charts
- API-based communication between frontend and backend

## 🧰 Technology Stack

### Frontend
- Angular 19
- TypeScript
- PrimeNG 19
- Tailwind CSS 3
- PrimeFlex
- RxJS
- Chart.js

### Backend
- ASP.NET Core Web API
- C#
- .NET 8
- ADO.NET / Microsoft.Data.SqlClient
- Newtonsoft.Json
- Swagger / OpenAPI

### Database
- Microsoft SQL Server
- Stored Procedures

## 🏗️ Application Architecture

```text
Student / Staff / Admin
          |
          v
 Angular 19 Frontend
          |
          | HTTP API Requests
          v
 ASP.NET Core Web API
          |
          v
 Data Access Layer (DAL)
          |
          v
    SQL Server
```

## 📁 Project Structure

### Frontend

```text
onlineExam/
├── src/
│   ├── app/
│   │   ├── layout/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   └── service/
│   │   └── reusable/
│   ├── assets/
│   └── styles.scss
├── angular.json
└── package.json
```

### Backend

```text
OnlineExamApi/
├── OnlineExamApi/
│   ├── Controllers/
│   ├── Uploads/
│   ├── Program.cs
│   └── appsettings.json
└── OnlineExamDAL/
    ├── BO/
    └── DAL/
```

## ⚙️ Installation and Setup

### 1. Clone the frontend repository

```bash
git clone https://github.com/sasikumar-oo/onlineExam.git
cd onlineExam
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure the backend API URL

Update the API base URL in:

`src/app/pages/service/api.service.ts`

The current development configuration uses:

```typescript
apiUrl = 'http://localhost:5087/api/';
```

Make sure this matches the backend API address.

### 4. Start the Angular application

```bash
ng serve
```

Open:

`http://localhost:4200/`

### 5. Run the backend API

Open the `OnlineExamApi` solution in Visual Studio or navigate to the API project directory and run:

```bash
dotnet restore
dotnet run
```

### 6. Configure the database

- Configure the SQL Server connection string in `appsettings.json`.
- Make sure the required database and stored procedures are available.
- Ensure the API can connect to the configured SQL Server instance.

**Note:** The database schema and stored-procedure scripts need to be supplied separately; they are not included in the uploaded backend archive.

## 🔐 Development Notes

- The frontend and backend are configured for local development.
- The examination interface includes browser fullscreen and tab-switch handling.
- The backend includes a code execution endpoint; it requires proper sandboxing and security controls before any public deployment.

## 🎓 Project Information

**Project:** Online Examination Management System  
**Category:** Academic Full-Stack Web Development Project  
**Developer:** Sasikumar D  
**Degree:** B.Sc. Computer Science

## 👨‍💻 Developer

**Sasikumar D**

- GitHub: [sasikumar-oo](https://github.com/sasikumar-oo)

---

*Built to explore full-stack web application development, API integration, database operations and online examination workflows.*

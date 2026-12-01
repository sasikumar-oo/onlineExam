# Online Examination Management System

A full-stack Online Examination Management System developed using Angular 19, ASP.NET Core Web API and Microsoft SQL Server.

The application provides examination management, question creation, student exam participation, answer submission and result evaluation through a web-based interface.

## 🚀 Project Overview

The system is designed to support three main workflows:

- Administration of users, departments, subjects and answer types.
- Creation and management of examinations and questions.
- Student examination participation, answer submission and result evaluation.

## ✨ Features

### User Management
- User login
- User profile management
- Profile image upload
- Department and role selection
- Password update interface

### Department and Subject Management
- Create and manage departments
- Add subjects under departments
- Edit department and subject information

### Examination Management
- Create and edit examinations
- Configure examination date and duration
- Assign examinations to departments and subjects
- Set total examination marks
- Create questions with different answer types
- Configure multiple-choice options and question marks

### Student Examination
- View available examinations
- View examination details
- Answer text-based questions
- Select multiple-choice answers
- Navigate between questions
- Track answer completion progress
- Countdown examination timer
- Fullscreen examination mode
- Tab-switch detection with automatic exam submission

### Answer Evaluation and Results
- View submitted answer sheets
- Staff answer-sheet evaluation
- Enter marks for individual questions
- View student examination results

## 🧰 Technology Stack

### Frontend
- Angular 19
- TypeScript 5.6
- PrimeNG 19
- Tailwind CSS 3
- PrimeFlex
- RxJS
- Chart.js

### Backend
- ASP.NET Core Web API
- C#
- .NET 8
- ADO.NET
- Microsoft.Data.SqlClient

### Database
- Microsoft SQL Server
- Stored Procedures

## 🏗️ System Architecture

```text
          ADMIN / STAFF / STUDENT
                    |
                    v
             ANGULAR 19
             FRONTEND
                    |
              HTTP REQUESTS
                    |
                    v
          ASP.NET CORE WEB API
                    |
                    v
            DATA ACCESS LAYER
                    |
                    v
             SQL SERVER
```

## 📂 Project Structure

```text
onlineExam/
├── src/
│   └── app/
│       ├── layout/
│       ├── pages/
│       │   ├── auth/
│       │   ├── common/
│       │   ├── dashboard/
│       │   ├── service/
│       │   └── uikit/
│       └── reusable/
├── angular.json
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Angular CLI
- .NET 8 SDK
- Microsoft SQL Server

### 1. Clone the frontend repository

```bash
git clone https://github.com/sasikumar-oo/onlineExam.git
cd onlineExam
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the backend API URL

Open:

`src/app/pages/service/api.service.ts`

Update the API URL to match your backend environment.

The current source uses:

```typescript
apiUrl = 'http://localhost:5087/api/';
```

### 4. Start the Angular application

```bash
ng serve
```

Open `http://localhost:4200/` in your browser.

### 5. Start the backend

Clone the backend repository:

```bash
git clone https://github.com/sasikumar-oo/onlineExamAPI.git
```

Configure the SQL Server connection and required database objects, then run the ASP.NET Core API using .NET 8.

## 🔗 Related Repository

**Backend API:** [OnlineExamAPI](https://github.com/sasikumar-oo/onlineExamAPI)

**Frontend:** Angular 19

## 🎓 Project Information

- **Project Type:** Academic Project
- **Degree:** B.Sc. Computer Science
- **Category:** Full-Stack Web Application

## 👨‍💻 Developer

**Sasikumar D**

GitHub: [@sasikumar-oo](https://github.com/sasikumar-oo)

---

*Developed as an academic project to explore frontend development, REST API integration, database operations and online examination workflows.*

- GitHub: [sasikumar-oo](https://github.com/sasikumar-oo)

---

*Built to explore full-stack web application development, API integration, database operations and online examination workflows.*

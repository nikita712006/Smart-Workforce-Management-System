# Smart Workforce Management System

A full-stack workforce management system that enables organizations to efficiently manage employees, managers, user roles, and daily timesheets through a secure Role-Based Access Control (RBAC) system.

---

# Project Overview

Smart Workforce Management System is designed to simplify employee management by providing separate dashboards for Super Users, Managers, and Developers.

The system allows users to:

- Register and login securely
- Role-based authentication using JWT
- Manage users and assign roles
- Assign Developers to Managers
- Submit daily timesheets
- Approve or reject employee timesheets
- View timesheet history
- Bulk approve/reject timesheets
- Monitor workforce activities

The backend provides secure REST APIs for authentication, user management, manager assignment, and timesheet management.

---

# Features

## Authentication

- User Signup
- User Login
- Forgot Password / Reset Password
- Password Encryption using bcrypt
- JWT Authentication
- Input Validation

---

## Super User Features

- View all registered users
- Create users
- Manage user roles
- Assign Developers to Managers
- View organization hierarchy
- Dashboard Overview

---

## Manager Features

- View assigned developers
- Review submitted timesheets
- Approve timesheets
- Reject timesheets
- Bulk approve timesheets
- Bulk reject timesheets
- Pagination
- Sorting

---

## Developer Features

- Submit daily timesheets
- Add working hours
- Add task descriptions
- View timesheet history
- Track approval status

---

# User Roles

## SUPER_USER

- Manage Users
- Assign Managers
- View All Users
- Manage System

## MANAGER

- View Assigned Developers
- Approve / Reject Timesheets
- Manage Team

## DEVELOPER

- Submit Timesheets
- View Own Timesheets
- Track Approval Status

---

# Technology Stack

## Frontend

- React
- TypeScript
- Axios
- React Icons
- CSS

## Backend

- Node.js
- Express.js
- TypeScript
- MySQL
- JWT
- bcryptjs
- dotenv

---

# Database

MySQL Database

Main Tables

- users
- timesheets

---

# API Modules

## Authentication APIs

- User Registration
- User Login
- Reset Password

## User APIs

- Get All Users
- Get Managers
- Get Developers
- Assign Manager
- Get Assigned Developers

## Timesheet APIs

- Submit Timesheet
- View User Timesheets
- View Manager Timesheets
- Approve Timesheet
- Reject Timesheet
- Bulk Approve
- Bulk Reject

---

# Security

- JWT Authentication
- Password Hashing using bcrypt
- Environment Variables (.env)
- Input Validation
- Role-Based Authorization

---

# Project Structure

```text
LoginProject
│
├── backend
│   ├── src
│   │   ├── routes
│   │   │   ├── auth.ts
│   │   │   ├── users.ts
│   │   │   └── timesheets.ts
│   │   ├── db.ts
│   │   └── server.ts
│   ├── .env
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   └── App.tsx
│   └── package.json
│
├── screenshots
│   ├── login.png
│   ├── signup.png
│   ├── dashboard.png
│   ├── user-list.png
│   ├── assign-manager.png
│   ├── developer-timesheet.png
│   └── manager-review.png
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/nikita712006/Smart-Workforce-Management-System.git
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file.

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=login_app

JWT_SECRET=your_secret_key

PORT=5000
```

Run the backend server.

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# Application Screenshots

## Login Page

![Login](screenshots/login.png)

---

## Signup Page

![Signup](screenshots/signup.png)

---

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## User Management

![User Management](screenshots/user-list.png)

---

## Assign Manager

![Assign Manager](screenshots/assign-manager.png)

---

## Developer Timesheet

![Developer Timesheet](screenshots/developer-timesheet.png)

---

## Manager Review Dashboard

![Manager Review](screenshots/manager-review.png)

---

# Future Enhancements

- Email Notifications
- Attendance Management
- Leave Management
- Task Assignment Module
- Analytics Dashboard
- Export Reports (Excel/PDF)
- Docker Deployment
- Cloud Deployment

---

# Author

**Nikita Yadav**

GitHub: https://github.com/nikita712006

---

If you found this project useful, consider giving it a star.

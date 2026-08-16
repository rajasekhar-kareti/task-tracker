# Task Tracker Application

A full-stack Task Tracker application built using **Spring Boot, React, MySQL, and Spring Security**.

The application allows users to register, log in, create tasks, update task status, delete tasks, and manage their daily activities through a clean and responsive dashboard.

---

## 📌 Project Overview

The Task Tracker application provides a simple interface for managing personal tasks.

Users can:

- Create an account
- Login securely
- Create new tasks
- Add task descriptions
- Set task due dates
- Mark tasks as completed
- Move completed tasks back to pending
- Delete tasks
- View task statistics
- Logout from the application

The backend is developed using **Spring Boot REST APIs**, while the frontend is developed using **React and Vite**.

MySQL is used as the database.

---

## 🚀 Features

### User Management

- User registration
- User login
- Password encryption using BCrypt
- User logout
- Role-based security support
- USER and ADMIN roles

### Task Management

- Create tasks
- View all tasks
- Update task completion status
- Mark task as completed
- Mark completed task as pending
- Delete tasks
- Add task descriptions
- Add task due date and time

### Dashboard

The user dashboard displays:

- Total Tasks
- Completed Tasks
- Pending Tasks
- Task list
- Task status
- Task due date
- Add Task form
- Complete/Undo action
- Delete action
- Logout button

---

# 🛠️ Technology Stack

## Frontend

- React
- Vite
- JavaScript
- HTML5
- CSS3
- Fetch API

## Backend

- Java 17
- Spring Boot 3.2.5
- Spring Web
- Spring Data JPA
- Spring Security
- Hibernate
- Maven

## Database

- MySQL

## Development Tools

- Git
- GitHub
- VS Code
- IntelliJ IDEA / Eclipse
- Ubuntu / Linux
- Node.js
- npm
- Maven

---

# 📁 Project Structure

```text
task-tracker/
│
├── backend/
│   │
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── example/
│   │       │           │
│   │       │           ├── TaskTrackerApplication.java
│   │       │           │
│   │       │           ├── config/
│   │       │           │   └── SecurityConfig.java
│   │       │           │
│   │       │           ├── controller/
│   │       │           │   ├── AuthController.java
│   │       │           │   └── TaskController.java
│   │       │           │
│   │       │           ├── model/
│   │       │           │   ├── User.java
│   │       │           │   ├── Task.java
│   │       │           │   └── UserActivity.java
│   │       │           │
│   │       │           ├── repository/
│   │       │           │   ├── UserRepository.java
│   │       │           │   ├── TaskRepository.java
│   │       │           │   └── UserActivityRepository.java
│   │       │           │
│   │       │           └── service/
│   │       │               ├── AuthService.java
│   │       │               └── TaskService.java
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   ├── pom.xml
│   └── target/
│
├── frontend/
│   │
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   │
│   │   ├── components/
│   │   │   └── TaskList.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── UserDashboard.jsx
│   │   │
│   │   ├── styles/
│   │   │   ├── AdminDashboard.css
│   │   │   └── Login.css
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
# task-tracker
# task-tracker

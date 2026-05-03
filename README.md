# Project Management System (PMS)

A full-stack project management application built with **Spring Boot** and **React**. It supports projects, sprints, tasks, team members, comments, and activity logs — giving teams a centralized place to plan and track work.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [Data Model](#data-model)
- [Enums & Status Values](#enums--status-values)
- [Demo Data](#demo-data)

---

## Features

- **Projects** — Create and manage projects with status, priority, start/end dates, and ownership
- **Sprints** — Organize work into time-boxed sprints with goals and status tracking
- **Tasks** — Full task lifecycle with types, priorities, story points, assignees, and subtask support
- **Kanban Board** — Visual board for tracking task status across a sprint
- **Team Members** — Add users to projects with roles (Lead, Member, Reviewer)
- **Comments** — Threaded comments on tasks
- **Activity Logs** — Audit trail of changes per project, task, or user
- **Dashboard** — Overview of active projects, assigned tasks, team members, and key stats
- **Demo Data Seeder** — Auto-seeds realistic sample data on first run

---

## Tech Stack

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Java | 21 | Language |
| Spring Boot | 4.0.6 | Application framework |
| Spring Data JPA | — | ORM / data access |
| Spring Validation | — | Request validation |
| MySQL | — | Relational database |
| Lombok | — | Boilerplate reduction |
| Maven | — | Build tool |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 18.3.1 | UI framework |
| TypeScript | 5.7.2 | Type safety |
| Vite | 6.0.5 | Build tool & dev server |
| Redux Toolkit | 2.3.0 | State management |
| React Router | 6.28.0 | Client-side routing |
| React Hook Form | 7.54.2 | Form handling |
| Tailwind CSS | 3.4.17 | Utility-first styling |

---

## Project Structure

```
├── client/                     # React frontend
│   ├── src/
│   │   ├── api/                # RTK Query API slices
│   │   ├── app/                # Redux store & hooks
│   │   ├── components/         # Shared UI components
│   │   ├── features/           # Feature-specific components
│   │   │   ├── projects/
│   │   │   ├── sprints/
│   │   │   └── tasks/
│   │   ├── pages/              # Route-level page components
│   │   ├── types/              # TypeScript type definitions
│   │   └── utils/              # Helpers (formatting, enum colors)
│   ├── package.json
│   └── vite.config.ts
│
└── server/                     # Spring Boot backend
    └── src/main/java/com/pms/
        ├── config/             # CORS config, data seeder
        ├── controller/         # REST controllers
        ├── dto/
        │   ├── request/        # Incoming request DTOs
        │   └── response/       # Outgoing response DTOs
        ├── entity/             # JPA entities
        ├── enums/              # Status and type enumerations
        ├── exception/          # Global exception handling
        ├── repository/         # Spring Data JPA repositories
        └── service/            # Business logic layer
```

---

## Prerequisites

- **Java 21+**
- **Maven 3.8+**
- **Node.js 18+** and **npm**
- **MySQL 8+** — a running instance with a database created

---

## Getting Started

### Backend Setup

1. Create a MySQL database:
   ```sql
   CREATE DATABASE pms_db;
   ```

2. Configure the database connection in `server/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/pms_db
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   spring.jpa.hibernate.ddl-auto=update
   ```

3. Build and run the server:
   ```bash
   cd server
   ./mvnw spring-boot:run
   ```
   On Windows:
   ```bash
   cd server
   mvnw.cmd spring-boot:run
   ```

   The API will be available at `http://localhost:8080`.

   > On first startup, the `DataSeeder` automatically populates the database with sample users, a project, a sprint, and tasks so you can explore the app immediately.

### Frontend Setup

1. Install dependencies:
   ```bash
   cd client
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`. API requests are proxied to `http://localhost:8080` automatically.

3. To build for production:
   ```bash
   npm run build
   ```

---

## Configuration

The Vite dev server proxies all `/api` requests to the backend, so no CORS issues during development:

```ts
// client/vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  },
}
```

The backend has CORS configured to allow all origins (`@CrossOrigin(origins = "*")`) for development convenience.

---

## API Reference

All endpoints are prefixed with `/api/v1`. Responses follow a consistent envelope:

```json
{
  "success": true,
  "message": "...",
  "data": { ... }
}
```

### Users — `/api/v1/users`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a user |
| GET | `/` | List all users |
| GET | `/{id}` | Get user by ID |
| GET | `/email/{email}` | Get user by email |
| GET | `/role/{role}` | Filter users by role |
| GET | `/department/{department}` | Filter users by department |
| GET | `/search?keyword=` | Search users by name/email |
| PUT | `/{id}` | Update a user |
| DELETE | `/{id}` | Delete a user |

### Projects — `/api/v1/projects`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a project |
| GET | `/` | List all projects |
| GET | `/{id}` | Get project by ID |
| GET | `/status/{status}` | Filter by status |
| GET | `/priority/{priority}` | Filter by priority |
| GET | `/owner/{ownerId}` | Projects owned by a user |
| GET | `/member/{userId}` | Projects a user belongs to |
| GET | `/search?keyword=` | Search projects |
| PUT | `/{id}` | Update a project |
| PATCH | `/{id}/status?status=` | Update project status |
| DELETE | `/{id}` | Delete a project |
| POST | `/{projectId}/members` | Add a member to a project |
| GET | `/{projectId}/members` | List project members |
| PUT | `/{projectId}/members/{userId}` | Update member role |
| DELETE | `/{projectId}/members/{userId}` | Remove a member |

### Sprints — `/api/v1/sprints`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a sprint |
| GET | `/{id}` | Get sprint by ID |
| GET | `/project/{projectId}` | List sprints for a project |
| GET | `/project/{projectId}/status/{status}` | Filter sprints by status |
| PUT | `/{id}` | Update a sprint |
| PATCH | `/{id}/status?status=` | Update sprint status |
| DELETE | `/{id}` | Delete a sprint |

### Tasks — `/api/v1/tasks`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a task |
| GET | `/` | List all tasks |
| GET | `/{id}` | Get task by ID |
| GET | `/project/{projectId}` | Tasks in a project |
| GET | `/project/{projectId}/root` | Root-level tasks (no parent) |
| GET | `/sprint/{sprintId}` | Tasks in a sprint |
| GET | `/assignee/{userId}` | Tasks assigned to a user |
| GET | `/{id}/subtasks` | Subtasks of a task |
| GET | `/project/{projectId}/filter?status=&priority=&type=` | Filter tasks |
| GET | `/project/{projectId}/search?keyword=` | Search tasks |
| PUT | `/{id}` | Update a task |
| PATCH | `/{id}/status?status=` | Update task status |
| PATCH | `/{id}/assign/{userId}` | Assign task to a user |
| PATCH | `/{id}/sprint/{sprintId}` | Move task to a sprint |
| DELETE | `/{id}` | Delete a task |

### Comments — `/api/v1/comments`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Add a comment |
| GET | `/{id}` | Get comment by ID |
| GET | `/task/{taskId}` | Comments on a task |
| PUT | `/{id}?authorId=` | Update a comment |
| DELETE | `/{id}?authorId=` | Delete a comment |

### Activity Logs — `/api/v1/activity-logs`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/project/{projectId}` | Logs for a project |
| GET | `/task/{taskId}` | Logs for a task |
| GET | `/user/{userId}` | Logs for a user |

---

## Data Model

```
User
 ├── owns → Project (one-to-many)
 └── member of → ProjectMember (one-to-many)

Project
 ├── has → ProjectMember (one-to-many)
 ├── has → Sprint (one-to-many)
 └── has → Task (one-to-many)

Sprint
 └── has → Task (one-to-many)

Task
 ├── belongs to → Project
 ├── belongs to → Sprint (optional)
 ├── assigned to → User (optional)
 ├── reported by → User
 ├── parent → Task (optional, for subtasks)
 ├── has → Comment (one-to-many)
 └── has → Attachment (one-to-many)
```

---

## Enums & Status Values

**Project Status:** `PLANNING` · `IN_PROGRESS` · `ON_HOLD` · `COMPLETED` · `CANCELLED`

**Sprint Status:** `PLANNED` · `ACTIVE` · `COMPLETED`

**Task Status:** `TODO` · `IN_PROGRESS` · `IN_REVIEW` · `DONE` · `BLOCKED`

**Task Type:** `FEATURE` · `BUG` · `IMPROVEMENT` · `DOCUMENTATION`

**Priority:** `LOW` · `MEDIUM` · `HIGH` · `CRITICAL`

**User Role:** `ADMIN` · `MANAGER` · `DEVELOPER` · `TESTER`

**Project Member Role:** `LEAD` · `MEMBER` · `REVIEWER`

---

## Demo Data

On first startup, the `DataSeeder` creates the following sample data:

| Type | Details |
|---|---|
| Users | Alice Johnson (Admin), Bob Smith (Manager), Carol White (Developer), David Lee (Developer), Eva Brown (Tester) |
| Project | "E-Commerce Platform" — IN_PROGRESS, HIGH priority |
| Sprint | "Sprint 1" — ACTIVE, 2-week duration |
| Tasks | 5 tasks including a parent task with subtasks, a bug, and a documentation task |

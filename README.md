# Boomer — Jira Clone

Boomer is a full-stack project management and issue tracking application inspired by Jira. The goal is to help teams organize workspaces, projects, and issues through a modern Kanban-style workflow.

## Project Status

Development is currently focused on the backend.

- **Backend:** Significant foundation work is complete, including the PostgreSQL database schema, Prisma setup, authentication, middleware, and API structure.
- **Frontend:** Only the basic Next.js starter setup is present. Product screens and application features have not been implemented yet.

## Documentation

- [Backend documentation](./backend/BACKEND.md)
- [Frontend documentation](./frontend/FRONTEND.md)

## Tech Stack

### Backend

- Node.js and TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Zod validation
- Argon2 password hashing
- JWT authentication with HTTP-only cookies
- Docker Compose

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

## Planned Features

- User registration and login
- Workspace creation and invitations
- Workspace member roles
- Project management
- Jira-style issue keys and numbering
- Backlog and Kanban boards
- Issue types, priorities, assignees, and statuses
- Comments on issues
- Drag-and-drop issue movement

## Repository Structure

```text
Boomer/
├── backend/       Express API, Prisma schema, database logic
├── frontend/      Next.js application
├── docker-compose.yml
└── README.md
```

## Current Backend Progress

- PostgreSQL is configured through Docker Compose.
- Prisma models cover users, workspaces, members, projects, issues, and comments.
- User registration, login, logout, and authenticated `/me` endpoint are implemented.
- JWT sessions use secure HTTP-only cookies.
- Request validation and centralized error handling are in place.
- Health and database connectivity endpoints are available.
- Authenticated workspace endpoints support creation, listing, joining by invite code, and viewing workspace details.
- Workspace membership authorization is implemented, including admin-only member role updates and member removal.

Project, issue, and comment APIs are still to be added. Automated tests and API documentation are also pending.

## Current Frontend Progress

The frontend currently contains the default Next.js setup and has not begun Jira-clone feature development. There are no custom screens or API integrations yet.

## Getting Started

### Prerequisites

- Node.js
- Docker and Docker Compose
- npm

### Database

From the project root:

```bash
docker compose up -d
```

### Backend

Create a backend environment file with the required settings, then run:

```bash
cd backend
npm install
npm run db:generate
npm run db:migrate
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Status

- `GET /health` — health and database connection check
- `POST /api/auth/register` — create a user
- `POST /api/auth/login` — log in
- `POST /api/auth/logout` — log out
- `GET /api/auth/me` — return the authenticated user
- `POST /api/workspaces` — create a workspace
- `GET /api/workspaces` — list the authenticated user's workspaces
- `POST /api/workspaces/join` — join a workspace using its invite code
- `GET /api/workspaces/:workspaceId` — view a workspace the user belongs to
- `PATCH /api/workspaces/:workspaceId/members/:userId` — update a member's role (admin only)
- `DELETE /api/workspaces/:workspaceId/members/:userId` — remove a member (admin only)

Workspace endpoints require an authenticated session. Additional Jira-clone endpoints will be documented as they are implemented.

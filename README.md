# Task Management System

A full-stack Task Management System built using the MERN stack (MongoDB, Express.js, React.js and Node.js). The application allows users to register, log in and manage their personal tasks through a simple and responsive dashboard.

## Features

### User Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes for authenticated users.
- User-specific task management.

### Task Management
- Create new tasks.
- View all personal tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Add task descriptions and due dates.

### Dashboard
- View total tasks.
- View pending tasks.
- View completed tasks.
- Filter tasks by status.
- Responsive user interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | Runtime environment |
| Mongoose | Database object modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Axios | API communication |
| React Router | Frontend routing |
| Lucide React | Icons |
| CSS | Styling |

## Project Structure

```text
task-management-system/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/RajatPancha/task-management-system.git
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

The backend will run on port 5000.

### 3. Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

The frontend will run on port 5173.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Tasks

All task endpoints require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve user tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/complete` | Toggle task completion |
| DELETE | `/api/tasks/:id` | Delete a task |

## Security

- Passwords are hashed before being stored.
- JWT tokens are used to authenticate users.
- Task routes are protected by authentication middleware.
- Users can only access and modify their own tasks.
- Environment variables are used to protect sensitive configuration.

## Testing

The application was manually tested for:

- User registration and login.
- Authentication and protected routes.
- Task creation, updating and deletion.
- Task completion.
- Dashboard statistics and filtering.
- Data persistence after refreshing.
- User-specific task access.

## Future Improvements

- Task priority management.
- Task categories and labels.
- Search functionality.
- Notifications and reminders.
- Improved analytics and productivity reports.

## Author

Developed as an academic full-stack web development project.
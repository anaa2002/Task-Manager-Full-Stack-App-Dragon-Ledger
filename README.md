# Dragon Ledger 

Dragon Ledger is a full-stack project and task management application with secure authentication, protected user data, project CRUD, task CRUD, and a dark fantasy dragon-hoard inspired interface.

Users can create projects, manage tasks inside each project, update deadlines, track task status and priority, and organize their personal workflow through a protected dashboard.

## Features

### Authentication
- User signup and login
- JWT authentication using HTTP-only cookies
- Protected frontend routes
- Persistent login check with `/auth/me`
- Logout with cookie clearing

### Projects
- Create projects
- View all personal projects
- Update project title, description, status, and deadline
- Delete projects
- Project ownership protection
- Project deadline validation

### Tasks
- Create tasks inside specific projects
- View tasks belonging to a project
- Update task title, content, status, priority, and due date
- Delete tasks
- Task ownership protection
- Task due date validation
- Task due date cannot exceed project deadline

### Frontend
- React Router protected routes
- AuthContext for global authentication state
- Dashboard page
- Project details page
- Task edit modal
- Smaug-inspired dark fantasy UI theme

## Tech Stack

### Frontend
- React
- React Router
- Axios
- CSS Modules / organized CSS files

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- cookie-parser
- CORS

## Project Structure

```txt
frontend/
  src/
    api/
      axios.js
    components/
      Alert.jsx
      Navbar.jsx
      ProtectedRoute.jsx
      ProtectedLayout.jsx
    context/
      AuthContext.jsx
    features/
      projects/
        CreateProject.jsx
        ProjectCard.jsx
        ProjectList.jsx
      tasks/
        CreateTask.jsx
        TaskCard.jsx
        TaskEditModal.jsx
        TaskList.jsx
    pages/
      LoginPage.jsx
      SignupPage.jsx
      DashboardPage.jsx
      ProjectDetailsPage.jsx
    styles/
      variables.css
      base.css
      layout.css
      forms.css
      buttons.css
      cards.css
      alerts.css

backend/
  src/
    config/
      db.js
    controllers/
      authController.js
      ProjectController.js
      TaskController.js
    middleware/
      authMiddleware.js
      errorMiddleware.js
    Models/
      User.js
      Project.js
      Task.js
    routes/
      authRouter.js
      projectRouter.js
      taskRouter.js
    utils/
      ApiError.js
      asyncHandler.js
      apiFeatures.js
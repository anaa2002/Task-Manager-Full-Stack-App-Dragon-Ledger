import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import Navbar from "./components/Navbar";
import ProtectedLayout from "./components/ProtectedLayout";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route
              path="/projects/:projectId"
              element={<ProjectDetailsPage />}
            />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;

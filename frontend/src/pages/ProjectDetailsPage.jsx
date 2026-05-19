import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import TaskList from "../features/tasks/TaskList";
import CreateTask from "../features/tasks/CreateTask";
import "./ProjectDetailsPage.css";
import Alert from "../components/Alert";

function ProjectDetailsPage() {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getProjectTasks() {
    try {
      setLoading(true);
      const response = await api.get(`/projects/${projectId}/tasks`);
      const project = response.data.data.project;
      const tasks = response.data.data.projectTasks;
      setProject((prev) => project);
      setTasks((prev) => tasks);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProjectTasks();
  }, [projectId]);

  async function handleCreate(taskForm) {
    try {
      setError("");
      const taskData = { ...taskForm, project: projectId };
      if (!taskData.dueDate) delete taskData.dueDate;
      const response = await api.post("/tasks", taskData);
      setTasks((prev) => [...prev, response.data.data.task]);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  }

  async function handleUpdate(taskId, taskForm) {
    try {
      setError("");
      const taskData = { ...taskForm };
      if (!taskForm.dueDate) delete taskData.dueDate;
      const response = await api.patch(`/tasks/${taskId}`, taskData);
      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId ? response.data.data.task : task,
        ),
      );
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  }

  async function handleDelete(taskId) {
    try {
      setError("");
      const response = await api.delete(`/tasks/${taskId}`);
      setTasks((prev) =>
        prev.filter((t) => t._id !== response.data.data.task._id),
      );
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  }

  if (loading) return <h3>Loading...</h3>;

  return (
    <div className="page project-details-page">
      <header className="page-header project-vault-header">
        <Link className="back-link" to="/dashboard">
          &#8592; Back to Hoard
        </Link>

        <p className="eyebrow">Project Vault</p>
        <h1>{project.title}</h1>
        <p>
          {project.description || "No description carved into this vault yet."}
        </p>
      </header>

      <Alert type="error">{error}</Alert>

      <section className="project-details-grid">
        <div className="project-details-panel project-details-panel--wide">
          <div className="section-heading">
            <p className="eyebrow">Quest Scrolls</p>
            <h2>Tasks</h2>
          </div>
          <div className="scroll-panel">
            <TaskList
              tasks={tasks}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          </div>
        </div>

        <aside className="project-details-panel sticky-panel">
          <CreateTask onCreate={handleCreate} />
        </aside>
      </section>
    </div>
  );
}

export default ProjectDetailsPage;

import "./DashboardPage.css";
import ProjectList from "../features/projects/ProjectList";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import api from "../api/axios";
import CreateProject from "../features/projects/CreateProject";

function DashboardPage() {
  const { user, isLoading } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    async function getProjects() {
      try {
        const response = await api.get("/projects/", { params: {} });
        setProjects(response.data.data);
      } catch (error) {
        console.error(error.response?.data?.message || error.message);
      } finally {
        setLoadingProjects(false);
      }
    }
    getProjects();
  }, []);

  async function handleCreate(projectForm) {
    try {
      const projectData = { ...projectForm };

      if (!projectData.deadline) {
        delete projectData.deadline;
      }

      const response = await api.post("/projects/", projectData);
      setProjects((prev) => [...prev, response.data.data]);
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
    }
  }

  async function handleDelete(projectId) {
    const response = await api.delete(`/projects/${projectId}`);
    setProjects((prev) => prev.filter((p) => p._id !== projectId));
  }

  async function handleUpdate(projectId, projectForm) {
    const response = await api.patch(`/projects/${projectId}`, projectForm);
    const updatedProject = response.data.data;
    setProjects((prev) =>
      prev.map((p) => (p._id === projectId ? updatedProject : p)),
    );
    return updatedProject;
  }

  return (
    <div className="page">
      <section className="dashboard-grid">
        <div className="dashboard-panel dashboard-panel--wide">
          <div className="section-heading">
            <p className="eyebrow">Treasures</p>
            <h2>Your Projects</h2>
          </div>

          {loadingProjects ? (
            <p className="muted">Loading your hoard...</p>
          ) : (
            <div className="scroll-panel">
              <ProjectList
                projects={projects}
                handleDelete={handleDelete}
                handleUpdate={handleUpdate}
              />
            </div>
          )}
        </div>
        <aside className="dashboard-panel sticky-panel">
          <CreateProject onCreate={handleCreate} />
        </aside>
      </section>
    </div>
  );
}

export default DashboardPage;

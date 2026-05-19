import { useState } from "react";
import { Link } from "react-router-dom";

function ProjectCard({ project, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState(project);
  if (!project) return <h3>No Project Yet.</h3>;

  async function handleSubmit(e) {
    e.preventDefault();
    const updatedProject = await onUpdate(project._id, currentProject);
    setCurrentProject(updatedProject);
    setIsEditing(false);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setCurrentProject((prev) => ({ ...prev, [name]: value }));
  }

  if (isEditing) {
    return (
      <article className="card">
        <form onSubmit={handleSubmit}>
          <input
            name="title"
            value={currentProject.title}
            onChange={handleChange}
          />
          <input
            name="description"
            value={currentProject.description}
            onChange={handleChange}
          />
          <select
            name="status"
            value={currentProject.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="completed">Completed</option>
          </select>
          <input
            type="date"
            name="deadline"
            value={
              currentProject.deadline
                ? currentProject.deadline.slice(0, 10)
                : ""
            }
            onChange={handleChange}
          />
          <div className="card__actions">
            <button type="submit">Save</button>
            <button
              type="button"
              className="secondary"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </article>
    );
  }
  return (
    <article className="card">
      <h2 className="card__title">{currentProject.title}</h2>
      <p className="card__description">
        {currentProject.description || "No description."}
      </p>
      <div className="card__meta">
        <span className="badge">{currentProject.status}</span>
        <span className="badge">
          {currentProject.deadline
            ? new Date(currentProject.deadline).toLocaleDateString()
            : "No deadline"}
        </span>
      </div>

      <div className="card__actions">
        <button className="danger" onClick={() => onDelete(currentProject._id)}>
          Delete
        </button>

        <button className="secondary" onClick={() => setIsEditing(true)}>
          Edit
        </button>

        <Link className="button-link" to={`/projects/${currentProject._id}`}>
          View Details
        </Link>
      </div>
    </article>
  );
}

export default ProjectCard;

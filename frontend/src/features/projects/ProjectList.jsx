import "./ProjectList.css";
import ProjectCard from "./ProjectCard";

function ProjectList({ projects, handleDelete, handleUpdate }) {
  if (!projects.length) return <p>No projects yet.</p>;

  return (
    <div>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project._id}>
            <ProjectCard
              project={project}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectList;

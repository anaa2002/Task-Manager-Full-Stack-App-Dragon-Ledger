import { useState } from "react";
import TaskEditModal from "./TaskEditModal";
import "./TaskCard.css";

function TaskCard({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  function onClose() {
    setIsEditing(false);
  }

  if (isEditing) {
    return <TaskEditModal task={task} onUpdate={onUpdate} onClose={onClose} />;
  }

  return (
    <article className="card task-card">
      <h2 className="card__title">{task.title}</h2>
      <p className="card__description">{task.content || "No content."}</p>

      <div className="card__meta">
        <span className="badge">{task.status}</span>
        <span className="badge">Priority {task.priority}</span>
        <span className="badge">
          {task.dueDate
            ? new Date(task.dueDate).toLocaleDateString()
            : "No deadline"}
        </span>
      </div>

      <div className="card__actions">
        <button className="secondary" onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button
          className="danger"
          type="button"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;

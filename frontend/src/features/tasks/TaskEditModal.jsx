import "./TaskEditModal.css";
import { useState, useEffect } from "react";

function TaskEditModal({ task, onClose, onUpdate }) {
  const [taskForm, setTaskForm] = useState({
    title: task.title,
    content: task.content,
    dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    status: task.status || "todo",
    priority: task.priority || 3,
  });

  useEffect(() => {
    setTaskForm({
      title: task.title,
      content: task.content,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
      status: task.status || "todo",
      priority: task.priority || 3,
    });
  }, [task]);

  async function handleSubmit(e) {
    e.preventDefault();
    await onUpdate(task._id, taskForm);
    onClose();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setTaskForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="modal__header">
            <p className="eyebrow">Edit Quest</p>
            <h2>{task.title}</h2>
          </div>
          <input
            type="text"
            name="title"
            value={taskForm.title}
            onChange={handleChange}
            required
          />
          <textarea
            name="content"
            value={taskForm.content}
            onChange={handleChange}
          />
          <select name="status" value={taskForm.status} onChange={handleChange}>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <select
            name="priority"
            value={taskForm.priority}
            onChange={handleChange}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          <input
            type="date"
            name="dueDate"
            value={taskForm.dueDate ? taskForm.dueDate.slice(0, 10) : ""}
            onChange={handleChange}
          />

          <div className="modal__actions">
            <button type="submit">Edit</button>
            <button
              type="button"
              className="secondary"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskEditModal;

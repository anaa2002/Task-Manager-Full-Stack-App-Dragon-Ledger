import "./CreateTask.css";
import { useState } from "react";

function CreateTask({ onCreate }) {
  const [taskForm, setTaskForm] = useState({
    title: "",
    content: "",
    dueDate: "",
    status: "todo",
    priority: 3,
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setTaskForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await onCreate(taskForm);

    setTaskForm({
      title: "",
      content: "",
      dueDate: "",
      status: "todo",
      priority: 3,
    });
  }
  return (
    <form className="form-card create-task-form" onSubmit={handleSubmit}>
      <h2>New Quest</h2>
      <p>Carve a task into this project’s scroll.</p>
      <input
        placeholder="Title"
        type="text"
        name="title"
        value={taskForm.title}
        onChange={handleChange}
        required
      />

      <textarea
        placeholder="Content"
        name="content"
        value={taskForm.content}
        onChange={handleChange}
      />
      <select name="status" value={taskForm.status} onChange={handleChange}>
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <select name="priority" value={taskForm.priority} onChange={handleChange}>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
      <input
        type="date"
        name="dueDate"
        value={taskForm.dueDate}
        onChange={handleChange}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default CreateTask;

import { useState } from "react";

function CreateProject({ onCreate }) {
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    status: "active",
    deadline: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();
    await onCreate(projectForm);

    setProjectForm({
      title: "",
      description: "",
      status: "active",
      deadline: "",
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setProjectForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Add New Treasure</h2>
      <p>Forge a new project for your hoard.</p>
      <input
        type="text"
        name="title"
        placeholder="Title..."
        value={projectForm.title}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="description"
        value={projectForm.description}
        placeholder="Description..."
        onChange={handleChange}
      />
      <select name="status" value={projectForm.status} onChange={handleChange}>
        <option value="active">Active</option>
        <option value="paused">Paused</option>
        <option value="completed">Completed</option>
      </select>
      <input
        type="date"
        name="deadline"
        value={projectForm.deadline}
        onChange={handleChange}
      />
      <button type="submit">Add Project</button>
    </form>
  );
}

export default CreateProject;

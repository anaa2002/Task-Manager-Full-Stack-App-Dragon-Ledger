import "./TaskList.css";
import TaskCard from "./TaskCard";

function TaskList({ tasks, onUpdate, onDelete }) {
  if (!tasks.length) return <p className="muted">No tasks yet.</p>;
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task._id}>
          <TaskCard task={task} onUpdate={onUpdate} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}

export default TaskList;

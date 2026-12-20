import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTask({ addTask }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    addTask({
      title: title.trim(),
      description,
      priority,
      status,
    });

    alert("Task added successfully!");
    navigate("/my-tasks");
  };

  return (
    <div className="add-task">
      <div className="page-heading">
        <h1>Add New Task</h1>
        <p>Create and organize a new task for your work.</p>
      </div>

      <div className="add-task-card">
        <div className="form-heading">
          <h2>Task Information</h2>
          <p>Fill in the details below to create your task.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            placeholder="Write a short description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="form-row">
            <div>
              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div>
              <label>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <button type="submit">＋ Create Task</button>
        </form>
      </div>
    </div>
  );
}

export default AddTask;

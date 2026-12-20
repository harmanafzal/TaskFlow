import { useState } from "react";

function MyTasks({ tasks, deleteTask, updateTask }) {
  const [editingId, setEditingId] = useState(null);

  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("Medium");
  const [editStatus, setEditStatus] = useState("Pending");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setEditStatus(task.status);
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    if (!editTitle.trim()) {
      alert("Please enter a task title.");
      return;
    }

    updateTask({
      id: editingId,
      title: editTitle.trim(),
      description: editDescription,
      priority: editPriority,
      status: editStatus,
    });

    setEditingId(null);
    alert("Task updated successfully!");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (confirmDelete) {
      deleteTask(id);
    }
  };

  return (
    <div className="my-tasks">
      <div className="page-heading">
        <h1>My Tasks</h1>
        <p>Organize, track and manage all your tasks.</p>
      </div>

      <div className="tasks-container">
        <div className="tasks-top">
          <h2>All Tasks ({filteredTasks.length})</h2>
          <span className="total-label">Total: {tasks.length}</span>
        </div>

        <div className="task-filters">
          <input
            type="text"
            placeholder="🔍 Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        {filteredTasks.length === 0 ? (
          <p className="empty-message">No matching tasks found.</p>
        ) : (
          filteredTasks.map((task, index) => (
            <div className="task-card" key={task.id}>
              {editingId === task.id ? (
                <form onSubmit={handleUpdate}>
                  <label>Task Title</label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    required
                  />

                  <label>Description</label>
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />

                  <label>Priority</label>
                  <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>

                  <label>Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <button type="submit">Save Changes</button>

                  <button type="button" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <div className="task-card-heading">
                    <span className="task-number">Task #{index + 1}</span>

                    <div className="task-actions">
                      <button onClick={() => handleEdit(task)}>✏️ Edit</button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(task.id)}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </div>

                  <h3>{task.title}</h3>

                  <p>{task.description || "No description added."}</p>

                  <div className="task-details">
                    <span className={`status ${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>

                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority} Priority
                    </span>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyTasks;

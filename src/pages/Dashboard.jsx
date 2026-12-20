import { Link } from "react-router-dom";

function Dashboard({ tasks, deletedTasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  const deletedCount = deletedTasks.length;

  return (
    <div className="dashboard">
      {/* Dashboard Header */}
      <div className="top-header">
        <h1>Dashboard</h1>

        <span className="dashboard-welcome">Welcome to TaskFlow!</span>
      </div>

      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div>
          <h2>Stay Productive!</h2>

          <p>Organize your tasks and get more done.</p>

          <Link to="/add-task" className="banner-button">
            Add New Task →
          </Link>
        </div>

        <div className="banner-icon">📋</div>
      </div>

      {/* Dashboard Statistics */}
      <div className="stats-container">
        <div className="stat-card">
          <span>☑️</span>
          <h3>{totalTasks}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <span>✅</span>
          <h3>{completedTasks}</h3>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <span>🕒</span>
          <h3>{pendingTasks}</h3>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <span>🗑️</span>
          <h3>{deletedCount}</h3>
          <p>Deleted</p>
        </div>
      </div>

      {/* Your Tasks */}
      <div className="dashboard-tasks">
        <div className="section-heading">
          <h2>Your Tasks</h2>

          <Link to="/add-task">+ Add Task</Link>
        </div>

        {tasks.length === 0 ? (
          <p>No tasks available. Add your first task!</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Task Title</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task, index) => (
                  <tr key={task.id}>
                    <td>{index + 1}</td>

                    <td>{task.title}</td>

                    <td>
                      <span className={`status ${task.status.toLowerCase()}`}>
                        {task.status}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`priority ${task.priority.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>
                    </td>

                    <td>
                      <Link to="/my-tasks" className="view-button">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

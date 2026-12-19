function Dashboard({ tasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to TaskFlow! Manage your tasks easily.</p>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{totalTasks}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed Tasks</h3>
          <h2>{completedTasks}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Tasks</h3>
          <h2>{pendingTasks}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

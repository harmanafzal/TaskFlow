function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to TaskFlow! Manage your tasks easily.</p>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <h3>Completed Tasks</h3>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Tasks</h3>
          <h2>0</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

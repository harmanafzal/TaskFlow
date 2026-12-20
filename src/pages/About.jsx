function About() {
  return (
    <div className="about">
      <div className="page-heading">
        <h1>About TaskFlow</h1>
        <p>Learn more about your personal task management workspace.</p>
      </div>

      <div className="about-banner">
        <div className="about-icon">📋</div>
        <div>
          <h2>Welcome to TaskFlow</h2>
          <p>
            A simple and user-friendly task management system designed to help
            you stay organized and productive.
          </p>
        </div>
      </div>

      <div className="about-content">
        <div className="about-card">
          <h2>🎯 Our Purpose</h2>
          <p>
            Our purpose is to make task management easier by allowing users to
            create, update, track and delete their daily tasks in one place.
          </p>
        </div>

        <div className="about-card">
          <h2>⭐ Our Features</h2>
          <ul>
            <li>Add new tasks</li>
            <li>View and manage all tasks</li>
            <li>Edit and delete tasks</li>
            <li>Set task priorities</li>
            <li>Track task status</li>
            <li>Search and filter tasks</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;

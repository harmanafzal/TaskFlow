import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <h2>📋 TaskFlow</h2>
        <p>Manage your work</p>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        <NavLink to="/" end>
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink to="/add-task">
          <span>＋</span> Add Task
        </NavLink>

        <NavLink to="/my-tasks">
          <span>☑</span> My Tasks
        </NavLink>
      </nav>

      <p className="menu-heading">OTHER</p>

      <nav>
        <NavLink to="/about">
          <span>ⓘ</span> About
        </NavLink>

        <NavLink to="/contact">
          <span>✉</span> Contact
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="profile-icon">U</div>
        <div>
          <strong>TaskFlow User</strong>
          <p>Personal Workspace</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

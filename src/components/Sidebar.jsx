import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <h2>TaskFlow</h2>
        <p>Manage your work</p>
      </div>

      <nav>
        <NavLink to="/" end>
          Dashboard
        </NavLink>
        <NavLink to="/add-task">Add Task</NavLink>
        <NavLink to="/my-tasks">My Tasks</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;

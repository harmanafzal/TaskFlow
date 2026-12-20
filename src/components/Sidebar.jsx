import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  Info,
  Mail,
  CheckSquare,
  Sun,
  Moon,
} from "lucide-react";

function Sidebar({ darkMode, setDarkMode }) {
  return (
    <div className="sidebar">
      <div className="logo">
        <h2>
          <CheckSquare size={27} />
          TaskFlow
        </h2>
        <p>Manage your work</p>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        <NavLink to="/" end>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/add-task">
          <PlusCircle size={20} />
          Add Task
        </NavLink>

        <NavLink to="/my-tasks">
          <ClipboardList size={20} />
          My Tasks
        </NavLink>
      </nav>

      <p className="menu-heading">OTHER</p>

      <nav>
        <NavLink to="/about">
          <Info size={20} />
          About
        </NavLink>

        <NavLink to="/contact">
          <Mail size={20} />
          Contact
        </NavLink>
      </nav>

      {/* Night Mode Toggle */}
      <div className="theme-toggle">
        <Sun size={19} />

        <button
          type="button"
          className={`theme-switch ${darkMode ? "active" : ""}`}
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle dark mode"
        >
          <span></span>
        </button>

        <Moon size={19} />
      </div>

      <div className="sidebar-footer">
        <div className="profile-icon">H</div>
        <div>
          <strong>Harman Afzal</strong>
          <p>Personal Workspace</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

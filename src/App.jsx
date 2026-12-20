import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddTask from "./pages/AddTask";
import MyTasks from "./pages/MyTasks";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("taskflow-tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [deletedTasks, setDeletedTasks] = useState(() => {
    const savedDeletedTasks = localStorage.getItem("taskflow-deleted");
    return savedDeletedTasks ? JSON.parse(savedDeletedTasks) : [];
  });

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("taskflow-theme") === "dark";
  });

  // Save tasks
  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save deleted tasks
  useEffect(() => {
    localStorage.setItem("taskflow-deleted", JSON.stringify(deletedTasks));
  }, [deletedTasks]);

  // Save theme
  useEffect(() => {
    localStorage.setItem("taskflow-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Add Task
  const addTask = (newTask) => {
    setTasks((previousTasks) => [
      ...previousTasks,
      { ...newTask, id: Date.now() },
    ]);
  };

  // Delete Task
  const deleteTask = (id) => {
    const taskToDelete = tasks.find((task) => task.id === id);

    if (taskToDelete) {
      setDeletedTasks((previousTasks) => [...previousTasks, taskToDelete]);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id),
      );
    }
  };

  // Update Task
  const updateTask = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    );
  };

  return (
    <BrowserRouter>
      <div className={`app-container ${darkMode ? "dark-mode" : ""}`}>
        <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="main-content">
          {/* Top Header */}
          <div className="topbar">
            <div className="topbar-search">
              <span>🔍</span>
              <input type="text" placeholder="Search anything..." />
            </div>

            <div className="topbar-right">
              <span className="notification-icon">🔔</span>

              <div className="topbar-user">
                <div className="topbar-avatar">H</div>
                <span>Harman Afzal</span>
              </div>
            </div>
          </div>

          {/* Pages */}
          <Routes>
            <Route
              path="/"
              element={<Dashboard tasks={tasks} deletedTasks={deletedTasks} />}
            />

            <Route path="/add-task" element={<AddTask addTask={addTask} />} />

            <Route
              path="/my-tasks"
              element={
                <MyTasks
                  tasks={tasks}
                  deleteTask={deleteTask}
                  updateTask={updateTask}
                />
              }
            />

            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

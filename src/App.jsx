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

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = (newTask) => {
    setTasks((previousTasks) => [
      ...previousTasks,
      { ...newTask, id: Date.now() },
    ]);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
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
      <div className="app-container">
        <Sidebar />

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
                <div className="topbar-avatar">U</div>
                <span>TaskFlow User</span>
              </div>
            </div>
          </div>

          {/* Pages */}
          <Routes>
            <Route path="/" element={<Dashboard tasks={tasks} />} />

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

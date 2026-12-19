function AddTask() {
  return (
    <div className="add-task">
      <h1>Add New Task</h1>
      <p>Create a new task for your work.</p>

      <form>
        <label>Task Title</label>
        <input type="text" placeholder="Enter task title" />

        <label>Description</label>
        <textarea placeholder="Enter task description" />

        <label>Priority</label>
        <select>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <label>Status</label>
        <select>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}

export default AddTask;

import { useState,useEffect } from "react";

function AddTask({ addTask, editingTask, saveTask }) {
  const [title, setTitle] = useState("");
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;
    if (editingTask) {
      saveTask(editingTask.id, title);
    } else {
      addTask(title);
    }
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="submit">
        {editingTask ? "Save" : "Add Task"}
      </button>
    </form>
  );
}

export default AddTask;
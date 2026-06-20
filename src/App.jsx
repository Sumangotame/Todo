import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import { BrowserRouter } from 'react-router-dom'
import AddTask from './pages/AddTask'
import TaskList from './pages/TaskList'

function App() {
  const [tasks, setTasks] = useState([]);
  const [completed, setCompleted] = useState([])
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [notifications, setNotifications] = useState([]);
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
      completedDate: ''
    }
    setTasks([
      ...tasks,
      newTask
    ]);
    setNotifications((prev) => [
      {
        id: Date.now(),
        message: `Added task "${title}"`,
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          const updatedTask = {
            ...task,
            completed: !task.completed,
            completedDate: Date.now(),
          };

          if (!task.completed) {
            setNotifications((prev) => [
              {
                id: Date.now(),
                message: `Completed task "${task.title}"`,
                time: new Date().toLocaleTimeString(),
              },
              ...prev,
            ]);
          }

          return updatedTask;
        }

        return task;
      })
    );
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  };

  const updateTask = (id) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    setEditingTask(taskToEdit);

  }

  const saveTask = (id, newTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: newTitle }
          : task
      )
    );

    setEditingTask(null);
  };


  return (
    <>
      <BrowserRouter>
        <NavBar searchTerm={searchTerm}
          setSearchTerm={setSearchTerm} notifications={notifications}
        />
        <div className="container">
          <h1>My Tasks</h1>

          <AddTask addTask={addTask} editingTask={editingTask} saveTask={saveTask} />

          <TaskList
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            updateTask={updateTask}
            tasks={filteredTasks}
          />
        </div>
      </BrowserRouter>
    </>
  )
}

export default App

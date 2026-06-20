import dayjs from "dayjs";
function TaskList({ tasks, toggleTask, deleteTask, updateTask }) {
    return (
        <div className="task-list">
            {tasks.map((task) => (
                <div className="task-card" key={task.id}>
                    <div className="task-left">
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                        />

                        <span
                            className={`task-title ${task.completed ? "completed" : ""
                                }`}
                        >
                            <span>Task: {task.title}</span>
                        </span>
                        <span>Created Date : {dayjs(task.id).format("YYYY/MM/DD HH:mm")}</span>
                        {task.completed ? <span>Completed Date :{dayjs(task.completedDate).format("YYYY/MM/DD HH:mm")}</span> : ''}
                    </div>
                    <div className="button-container">
                        <button
                            className="delete-btn"
                            onClick={() => deleteTask(task.id)}
                        >
                            Delete
                        </button>
                        <button
                            className="update-btn"
                            onClick={() => updateTask(task.id)}
                        >
                            update
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TaskList;
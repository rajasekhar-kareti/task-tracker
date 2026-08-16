function TaskList({ tasks, toggleTask, deleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-message">
        <p>🎯 No tasks yet</p>
        <span>Add your first task above.</span>
      </div>
    );
  }

  const groupedTasks = tasks.reduce((groups, task) => {
    const date = task.dueDate || "No Date";

    if (!groups[date]) {
      groups[date] = [];
    }

    groups[date].push(task);

    return groups;
  }, {});

  const sortedDates = Object.keys(groupedTasks).sort();

  return (
    <div className="task-folders">

      {sortedDates.map((date) => (

        <div className="date-folder" key={date}>

          <div className="folder-header">
            <span className="folder-icon">📁</span>

            <div>
              <h2>{formatDate(date)}</h2>
              <span>
                {groupedTasks[date].length} task
                {groupedTasks[date].length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          <div className="folder-tasks">

            {groupedTasks[date].map((task) => (

              <div
                className={`task-item ${
                  task.completed ? "completed" : ""
                }`}
                key={task.id}
              >

                <div className="task-title">
                  {task.title}
                </div>

                <div className="task-actions">

                  <button
                    className="complete-button"
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed
                      ? "Completed ✓"
                      : "Complete"}
                  </button>

                  <button
                    className="cancel-button"
                    onClick={() => deleteTask(task.id)}
                  >
                    Cancel
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      ))}

    </div>
  );
}

function formatDate(dateString) {
  if (dateString === "No Date") {
    return "No Date";
  }

  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

export default TaskList;

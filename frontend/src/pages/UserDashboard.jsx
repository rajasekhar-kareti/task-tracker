import React, { useEffect, useState } from "react";
import "./Dashboard.css";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask as deleteTaskApi,
} from "../api/api";

const UserDashboard = () => {
  const [tasks, setTasks] = useState([]);

  const [showAddForm, setShowAddForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueAt, setDueAt] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* =========================
     LOAD TASKS
  ========================= */

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      setLoading(true);

      const data = await getTasks();

      setTasks(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  }

  /* =========================
     LOGOUT
  ========================= */

  function handleLogout() {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) {
      return;
    }

    /*
     * Remove login/session information.
     * This is safe even if you are not currently
     * storing a token.
     */
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");

    /*
     * Redirect to login page.
     */
    window.location.href = "/login";
  }

  /* =========================
     ADD TASK
  ========================= */

  async function handleAddTask(e) {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    try {
      const newTask = await createTask({
        title: title.trim(),
        description: description.trim(),
        dueAt: dueAt || null,
      });

      setTasks((previousTasks) => [
        ...previousTasks,
        newTask,
      ]);

      setTitle("");
      setDescription("");
      setDueAt("");

      setShowAddForm(false);

      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to create task.");
    }
  }

  /* =========================
     COMPLETE / PENDING TASK
  ========================= */

  async function handleCompleteTask(id) {
    try {
      const updatedTask = await updateTask(id);

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? updatedTask : task
        )
      );

      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to update task.");
    }
  }

  /* =========================
     DELETE TASK
  ========================= */

  async function handleDeleteTask(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteTaskApi(id);

      setTasks((previousTasks) =>
        previousTasks.filter(
          (task) => task.id !== id
        )
      );

      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to delete task.");
    }
  }

  /* =========================
     SUMMARY
  ========================= */

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  /* =========================
     UI
  ========================= */

  return (
    <div className="dashboard-page">

      <div className="dashboard-container">

        {/* =========================
            HEADER
        ========================= */}

        <div className="dashboard-header">

          <div className="welcome-section">

            <h1>
              Welcome, Vinay 👋
            </h1>

            <p>
              Stay organized and keep track of your tasks.
            </p>

          </div>

          {/* LOGOUT BUTTON */}

          <button
            className="logout-button"
            onClick={handleLogout}
            title="Logout"
          >
            <span className="logout-icon">
              ↪
            </span>

            Logout
          </button>

        </div>


        {/* =========================
            ERROR
        ========================= */}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}


        {/* =========================
            SUMMARY CARDS
        ========================= */}

        <div className="summary-grid">

          <div className="summary-card total-card">

            <div className="summary-icon">
              📋
            </div>

            <div>
              <span>Total Tasks</span>

              <h2>
                {totalTasks}
              </h2>
            </div>

          </div>


          <div className="summary-card completed-card">

            <div className="summary-icon">
              ✓
            </div>

            <div>
              <span>Completed</span>

              <h2>
                {completedTasks}
              </h2>
            </div>

          </div>


          <div className="summary-card pending-card">

            <div className="summary-icon">
              ⏳
            </div>

            <div>
              <span>Pending</span>

              <h2>
                {pendingTasks}
              </h2>
            </div>

          </div>

        </div>


        {/* =========================
            TASK SECTION
        ========================= */}

        <div className="tasks-section">

          <div className="section-header">

            <div>

              <h2>
                Your Tasks
              </h2>

              <p>
                Manage your tasks and stay productive.
              </p>

            </div>


            <button
              className="add-task-button"
              onClick={() =>
                setShowAddForm(!showAddForm)
              }
            >
              {showAddForm
                ? "✕ Close"
                : "+ Add Task"}
            </button>

          </div>


          {/* =========================
              ADD TASK FORM
          ========================= */}

          {showAddForm && (

            <form
              className="add-task-form"
              onSubmit={handleAddTask}
            >

              <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
              />


              <textarea
                placeholder="Task description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />


              <input
                type="datetime-local"
                value={dueAt}
                onChange={(e) =>
                  setDueAt(e.target.value)
                }
              />


              <button
                type="submit"
                className="save-task-button"
              >
                Create Task
              </button>

            </form>

          )}


          {/* =========================
              TASK LIST
          ========================= */}

          <div className="task-list">

            {loading ? (

              <div className="empty-state">
                <h3>
                  Loading tasks...
                </h3>
              </div>

            ) : tasks.length === 0 ? (

              <div className="empty-state">

                <div className="empty-icon">
                  📝
                </div>

                <h3>
                  No tasks yet
                </h3>

                <p>
                  Create your first task to get started.
                </p>

              </div>

            ) : (

              tasks.map((task) => (

                <div
                  className={`task-card ${
                    task.completed
                      ? "task-completed"
                      : ""
                  }`}
                  key={task.id}
                >

                  {/* =========================
                      LEFT SIDE
                  ========================= */}

                  <div className="task-left">

                    <button
                      type="button"
                      className={`task-checkbox ${
                        task.completed
                          ? "checked"
                          : ""
                      }`}
                      onClick={() =>
                        handleCompleteTask(task.id)
                      }
                      title={
                        task.completed
                          ? "Mark as pending"
                          : "Complete task"
                      }
                    >
                      {task.completed && "✓"}
                    </button>


                    <div className="task-info">

                      <h3>
                        {task.title}
                      </h3>


                      {task.description && (
                        <p className="task-description">
                          {task.description}
                        </p>
                      )}


                      <div className="task-meta">

                        <span
                          className={
                            task.completed
                              ? "status completed"
                              : "status pending"
                          }
                        >
                          {task.completed
                            ? "Completed"
                            : "Pending"}
                        </span>


                        <span className="due-date">

                          {task.dueAt
                            ? `Due: ${formatDateTime(
                                task.dueAt
                              )}`
                            : "Due: Pending"}

                        </span>

                      </div>

                    </div>

                  </div>


                  {/* =========================
                      RIGHT SIDE
                  ========================= */}

                  <div className="task-actions">

                    <button
                      type="button"
                      className="action-button complete-button"
                      onClick={() =>
                        handleCompleteTask(task.id)
                      }
                      title={
                        task.completed
                          ? "Mark as pending"
                          : "Complete task"
                      }
                    >
                      {task.completed
                        ? "↩"
                        : "✓"}
                    </button>


                    <button
                      type="button"
                      className="action-button delete-button"
                      onClick={() =>
                        handleDeleteTask(task.id)
                      }
                      title="Delete task"
                    >
                      🗑
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </div>
  );
};


/* =========================
   DATE FORMATTER
========================= */

function formatDateTime(dateString) {

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}


export default UserDashboard;
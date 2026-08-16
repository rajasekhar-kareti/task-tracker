import { useEffect, useState } from "react";

function AdminDashboard() {

  const [stats, setStats] =
    useState({
      totalUsers: 0,
      totalTasks: 0,
      completedTasks: 0,
      pendingTasks: 0
    });

  const [users, setUsers] =
    useState([]);

  useEffect(() => {

    loadStatistics();

    loadUsers();

  }, []);

  const getHeaders = () => {

    const token =
      localStorage.getItem("token");

    return {
      Authorization: `Bearer ${token}`
    };
  };

  const loadStatistics = async () => {

    const response =
      await fetch(
        "http://localhost:8080/api/admin/statistics",
        {
          headers: getHeaders()
        }
      );

    const data =
      await response.json();

    setStats(data);
  };

  const loadUsers = async () => {

    const response =
      await fetch(
        "http://localhost:8080/api/admin/users",
        {
          headers: getHeaders()
        }
      );

    const data =
      await response.json();

    setUsers(data);
  };

  return (

    <div className="admin-dashboard">

      <h1>Admin Dashboard</h1>

      <p>
        Monitor users and task performance
      </p>

      <div className="admin-stats">

        <div className="stat-card">

          <h2>
            {stats.totalUsers}
          </h2>

          <span>
            Users
          </span>

        </div>

        <div className="stat-card">

          <h2>
            {stats.totalTasks}
          </h2>

          <span>
            Total Tasks
          </span>

        </div>

        <div className="stat-card">

          <h2>
            {stats.completedTasks}
          </h2>

          <span>
            Completed
          </span>

        </div>

        <div className="stat-card">

          <h2>
            {stats.pendingTasks}
          </h2>

          <span>
            Pending
          </span>

        </div>

      </div>

      <div className="users-section">

        <h2>
          Users
        </h2>

        <table>

          <thead>

            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Last Active</th>
            </tr>

          </thead>

          <tbody>

            {users.map(user => (

              <tr key={user.id}>

                <td>
                  {user.username}
                </td>

                <td>
                  {user.email}
                </td>

                <td>
                  {user.role}
                </td>

                <td>
                  {user.lastActiveAt}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminDashboard;

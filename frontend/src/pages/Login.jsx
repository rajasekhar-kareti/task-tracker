import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/api";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const data =
        await login(username, password);

      if (!data.token) {

        setError(
          data || "Invalid username or password"
        );

        return;
      }

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      if (data.role === "ADMIN") {

        navigate("/admin");

      } else {

        navigate("/dashboard");
      }

    } catch (error) {

      setError("Login failed");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Task Tracker</h1>

        <p>Login to continue</p>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/register">
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;

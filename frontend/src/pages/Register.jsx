import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api/api";
import "../styles/Login.css";

function Register() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const data =
        await register(
          username,
          email,
          password
        );

      if (!data.token) {

        setError(
          data || "Registration failed"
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

      navigate("/dashboard");

    } catch (error) {

      setError("Registration failed");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Create Account</h1>

        <p>Start managing your tasks</p>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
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
            Register
          </button>

        </form>

        <p>
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;

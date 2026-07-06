import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    // ADMIN LOGIN
    if (
      username === "admin" &&
      password === "admin123"
    ) {
      localStorage.setItem(
        "isAdmin",
        "true"
      );

      alert(
        "Admin Login Successful"
      );

      navigate("/products");
    } else {
      alert(
        "User Mode Activated"
      );

      localStorage.setItem(
        "isAdmin",
        "false"
      );

      navigate("/products");
    }
  };

  return (
    <div className="page">
      <div className="login-box">
        <h1>Login</h1>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
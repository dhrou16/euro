import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADMIN_USER, ADMIN_PASS } from "../utils/auth";
import "./AdminLogin.css";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === ADMIN_USER && password === ADMIN_PASS) {
      localStorage.setItem("euro_admin", "true");
      navigate("/admin/dashboard");
    } else {
      setMessage("Invalid admin credentials");
    }
  };

  return (
    <main className="admin-login">
      <div className="admin-login__card">
        <img src="/euro.png" alt="Euro" className="admin-login__logo" />
        <h1>Admin Login</h1>
        <p>Enter your admin credentials.</p>

        <form onSubmit={handleSubmit} className="admin-login__form">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>

        {message && <p className="admin-login__message">{message}</p>}
      </div>
    </main>
  );
}
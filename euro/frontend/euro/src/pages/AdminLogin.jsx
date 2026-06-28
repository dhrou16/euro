import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/admin/dashboard");
  };

  return (
    <main className="admin-login">
      <div className="admin-login__card">
        <p className="admin-login__tag">Admin Access</p>
        <h1 className="admin-login__title">Sign in to Dashboard</h1>

        <form onSubmit={handleSubmit} className="admin-login__form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="admin-login__input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="admin-login__input"
          />
          <button type="submit" className="admin-login__button">
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
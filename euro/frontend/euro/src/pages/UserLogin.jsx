import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserLogin.css";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      localStorage.setItem("euro_user", JSON.stringify({ email }));
      navigate("/");
    } else {
      setMessage("Please enter email and password");
    }
  };

  const googleLogin = () => {
    localStorage.setItem("euro_user", JSON.stringify({ email: "google-user@gmail.com" }));
    navigate("/");
  };

  return (
    <main className="user-login">
      <div className="user-login__card">
        <img src="/euro.png" alt="Euro" className="user-login__logo" />
        <h1>User Login</h1>
        <p>Login with email/password or Google.</p>

        <form onSubmit={handleSubmit} className="user-login__form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>

        <button onClick={googleLogin} className="google-btn">
          Continue with Google
        </button>

        {message && <p className="user-login__message">{message}</p>}
      </div>
    </main>
  );
}
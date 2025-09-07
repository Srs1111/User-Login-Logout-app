import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./Login.css";

//Login handling
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/login",
        { email, password },
        { withCredentials: true }
      );
      setMessage(res.data.message);
      setLoggedIn(true);
    } catch (err) {
      setMessage(err.response?.data?.error || "Error");
      setLoggedIn(false);
    }
  };
  //Logout Handling
  const handleLogout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/logout",
        {},
        { withCredentials: true }
      );
      setMessage(res.data.message);
      setLoggedIn(false);
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setMessage("Logout failed");
    }
  };

  return (
    <div className="login-container">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <br />
        <button className="login-btn" type="submit">
          Login
        </button>
      </form>

      {isLoggedIn && (
        <button
          className="logout-btn primary"
          onClick={handleLogout}
          style={{ marginTop: "10px" }}
        >
          Logout
        </button>
      )}

      <p>{message}</p>
    </div>
  );
}

export default Login;

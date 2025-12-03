import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { username, password }
      );

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("username", res.data.username || username);
        nav("/chat");
      } else {
        alert(res.data.error || "Login failed");
      }
    } catch (err) {
      alert("Login error");
      console.error(err);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="muted">Login to your chat account</p>

        <form onSubmit={submit} className="auth-form">
          <input
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />
          <button className="btn-primary" type="submit">Sign in</button>
        </form>

        <div className="auth-foot">
          <span>Don't have an account?</span>
          <Link to="/register" className="link">Register</Link>
        </div>
      </div>
    </div>
  );
}

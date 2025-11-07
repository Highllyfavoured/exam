import React, { useState, useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../App"

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const { setUser } = useContext(Context);

  function handleChange(e) {
    setLoginData((prev) => {
      let previousData = { ...prev };
      previousData[e.target.name] = e.target.value;
      return previousData;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(loginData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.detail || "Invalid credentials.");
    
      setMessage("Login successful! Redirecting...");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (e) {
      setMessage(e.message);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h3>Welcome to the Login page</h3>
        
        <label>Email</label>
        <input
          type="text"
          name="email"
          placeholder="Enter your email"
          value={loginData.email}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={loginData.password}
          onChange={handleChange}
        />

        <button type="submit" className="submit-btn">
          Login
        </button>
      </form>

      {message && <p>{message}</p>}

      <p>
        Don't have an account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
};

export default Login;



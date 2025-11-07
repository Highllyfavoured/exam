import React, { useState, useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../App";

const Signup = () => {
  const [signupData, setSignupData] = useState({
    full_name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { setUser } = useContext(Context);

  function handleChange(e) {
    setSignupData((prev) => {
      let previousData = { ...prev };
      previousData[e.target.name] = e.target.value;
      return previousData;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!signupData.email.includes("@")) {
      setMessage("Invalid email format.");
      return;
    }
    if (signupData.password.length < 6) {
      setMessage("Password must be at least 6 characters long.");
      return;
    }

    try {
      // <- note: changed to backend route /signup (no /api prefix)
      const res = await fetch("http://127.0.0.1:8000/signup", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(signupData),
      });

      // network-level failure will throw before this line; catch will handle it
      const data = await res.json();

      if (!res.ok) {
        // show backend-provided message if available
        throw new Error(data?.detail || "Signup failed with status " + res.status);
      }

      setUser({
        id: data?.data?.user_id,
        full_name: signupData.full_name,
        email: signupData.email,
      });

      setMessage("Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      // Log full error for debugging (network vs server)
      console.error("Signup request failed:", err);
      setMessage(err.message || "Failed to reach server.");
    }
  }

  return (
    <div>
      <div>
        <form onSubmit={handleSubmit}>
          <h3>Welcome to the Signup page</h3>

          <label>Full Name</label>
          <input
            type="text"
            name="full_name"
            placeholder="What is your name?"
            value={signupData.full_name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="text"
            name="email"
            placeholder="Enter your email"
            value={signupData.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={signupData.password}
            onChange={handleChange}
          />

          <button type="submit" className="submit-btn">
            Signup
          </button>
        </form>

        {message && <p>{message}</p>}

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

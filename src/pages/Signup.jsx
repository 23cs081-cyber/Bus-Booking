import React, { useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const { signup } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      showToast("Please fill all fields", "error");
      return;
    }

    try {
      const res = await api.post("/signup", {
        name,
        email,
        password
      });

      if (res.status === 201) {
        showToast("Account Created Successfully!", "success");

        // Update global context first
        signup(res.data.user);

        // Then redirect
        if (location.state?.from) {
          navigate(location.state.from, { state: location.state });
        } else {
          navigate("/user-dashboard");
        }
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || "Registration failed", "error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Join SAK Bus</h2>
        <p className="login-subtitle">Create your account</p>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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

          <button type="submit">Sign Up</button>
        </form>

        <p className="signup-text">
          Already have an account?
          <span onClick={() => navigate("/login")}> Login</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;

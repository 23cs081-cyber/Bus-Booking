import React, { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import { useToast } from "../context/ToastContext";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      showToast("Please fill all fields", "error");
      return;
    }

    try {
      const res = await api.post("/login", { email, password });
      if (res.data && res.data.user) {
        // Use global login function from AuthContext
        login(email, password, res.data.user);

        showToast("Login Successful!", "success");

        // Check if there is a redirect path
        if (location.state?.from) {
          navigate(location.state.from, { state: location.state });
        } else if (res.data.user.role === 'admin') {
          navigate("/admin-dashboard");
        } else {
          navigate("/user-dashboard");
        }
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || "Invalid credentials or server error", "error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Sak Bus Booking</h2>
        <p className="login-subtitle">Login to continue</p>

        <form onSubmit={handleSubmit}>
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

        <p className="signup-text">
          Don’t have an account?
          <span onClick={() => navigate("/signup")}> Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;

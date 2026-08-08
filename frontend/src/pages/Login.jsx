import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    if (error) {
      setError("");
    }
  };

  const loginUser = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await API.post("/auth/login", form);
      const token = response.data.token;

      if (!token) {
        throw new Error("Invalid login");
      }

      login(token);
      navigate("/dashboard");
    } catch (err) {
      const message = err?.response?.data?.message || "Invalid login";
      setError(message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__header">
          <span className="auth-pill">Welcome back</span>
          <h2>Login</h2>
          <p className="auth-subtitle">Continue your learning journey with your account.</p>
        </div>

        <form className="form-grid" onSubmit={loginUser}>
          <input
            className="auth-input"
            name="email"
            type="email"
            value={form.email}
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            className="auth-input"
            name="password"
            type="password"
            value={form.password}
            placeholder="Password"
            onChange={handleChange}
            required
          />

          {error && <p className="auth-error">{error}</p>}

          <button className="auth-button" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
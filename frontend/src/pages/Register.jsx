import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    if (error) {
      setError("");
    }
  };

  const passwordMismatch = confirmPassword.length > 0 && form.password !== confirmPassword;

  const registerUser = async (e) => {
    e.preventDefault();
    setError("");

    if (passwordMismatch) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await API.post("/auth/register", form);
      alert(response.data.message);
      navigate("/login");
    } catch (err) {
      const message = err?.response?.data?.message || "Registration failed";
      setError(message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__header">
          <span className="auth-pill">New here</span>
          <h2>Create Account</h2>
          <p className="auth-subtitle">Join the community and start planning your study journey.</p>
        </div>

        <form className="form-grid" onSubmit={registerUser}>
          <input
            className="auth-input"
            name="name"
            value={form.name}
            placeholder="Name"
            onChange={handleChange}
            required
          />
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
          <input
            className="auth-input"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            placeholder="Confirm password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {passwordMismatch && <p className="auth-error">Passwords do not match.</p>}
          {error && !passwordMismatch && <p className="auth-error">{error}</p>}

          <button className="auth-button" type="submit" disabled={passwordMismatch || !form.name || !form.email || !form.password || !confirmPassword}>
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
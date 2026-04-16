import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "./AuthService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // ✅ USER-FRIENDLY FRONTEND VALIDATION
    if (!email.trim() && !password) {
      setError("Email and password are required.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter email address.");
      return;
    }

    if (!password) {
      setError("Please enter password.");
      return;
    }

    // Clear previous session (kept as-is)
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    try {
      const data = await login(email.trim(), password);

      if (data.mustChangePassword) {
        navigate("/change-password");
      } else {
        if (data.role === "ADMIN") navigate("/dashboard");
        else if (data.role === "MANAGER") navigate("/manager");
        else navigate("/leader");
      }
    } catch (err) {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-left">
          <h1>Risk Platform</h1>
          <p>
            Enterprise Risk Management System for tracking, analyzing,
            and mitigating organizational risks.
          </p>
        </div>

        <div className="auth-right">
          <h2>Sign in</h2>

          {/* ✅ CLEAR USER MESSAGE */}
          {error && <p className="alert-error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="btn-primary">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
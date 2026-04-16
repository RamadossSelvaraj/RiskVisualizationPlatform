import { useState } from "react";
import ApiClient from "../services/ApiClient";
import { useNavigate } from "react-router-dom";
import { getRole } from "./authUtils";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match");
      return;
    }

    try {
      await ApiClient.post("/api/auth/change-password", {
        email: localStorage.getItem("userEmail"),
        oldPassword,
        newPassword
      });

      setMessage("Password updated successfully");

      setTimeout(() => {
        const role = getRole();
        if (role === "ADMIN") navigate("/dashboard");
        else if (role === "MANAGER") navigate("/manager");
        else navigate("/leader");
      }, 1200);
    } catch (err) {
      const errorMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.message || "Password update failed";

      setError(errorMsg);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-left">
          <h1>Security Update</h1>
          <p>
            For your account safety, please change your temporary password
            before continuing.
          </p>
        </div>

        <div className="auth-right">
          <h2>Change Password</h2>

          {message && <p className="alert-success">{message}</p>}
          {error && <p className="alert-error">{error}</p>}

          <form onSubmit={handleSubmit} autoComplete="off">
            <input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit" className="btn-primary">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;

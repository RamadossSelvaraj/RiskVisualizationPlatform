import { useState } from "react";
import { createUser } from "./AdminService";

function UserForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Simple email validation
  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // ✅ USER‑FRIENDLY FRONTEND VALIDATIONS
    if (!email.trim()) {
      setMessage("Please enter user email.");
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!role) {
      setMessage("Please select a role.");
      return;
    }

    setLoading(true);

    try {
      await createUser({
        email: email.trim(),
        role
      });

      // ✅ SUCCESS MESSAGE
      setMessage(
        "✅ User created successfully. Temporary password has been sent to email."
      );

      // ✅ RESET FORM
      setEmail("");
      setRole("");

      // ✅ AUTO-CLOSE AFTER SUCCESS
      setTimeout(() => {
        setMessage("");
        if (onSuccess) {
          onSuccess();
        }
      }, 1500);
    } catch (err) {
      setMessage(
        "❌ Failed to create user. Email may already exist."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "500px" }}>
      <h3>Add User</h3>

      {/* ✅ USER FEEDBACK MESSAGE */}
      {message && (
        <p
          className={
            message.startsWith("✅") ? "alert-success" : "alert-error"
          }
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="User Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="" disabled>
            Select Role
          </option>
          <option value="ADMIN">ADMIN</option>
          <option value="MANAGER">MANAGER</option>
          <option value="VIEWER">LEADER</option>
        </select>

        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? "Creating User..." : "Create User"}
        </button>
      </form>
    </div>
  );
}

export default UserForm;

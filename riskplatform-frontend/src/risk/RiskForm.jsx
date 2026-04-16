import { useState } from "react";
import ApiClient from "../services/ApiClient";

function RiskForm({ onSuccess }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("HIGH");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); // ✅ for success & error messages

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // ✅ FRONTEND VALIDATION (USER FRIENDLY)
    if (!title.trim()) {
      setMessage("Please enter a risk title.");
      return;
    }

    if (!description.trim()) {
      setMessage("Please enter a risk description.");
      return;
    }

    if (!category) {
      setMessage("Please select a category.");
      return;
    }

    setLoading(true);

    try {
      await ApiClient.post("/api/risks", {
        title,
        description,
        category,
        severity
      });

      // ✅ Reset form
      setTitle("");
      setDescription("");
      setCategory("");
      setSeverity("HIGH");

      // ✅ Success message
      setMessage("✅ Risk added successfully.");

      // ✅ Auto-hide success message after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);

      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setMessage("❌ Failed to create risk. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", marginBottom: "30px" }}>
      <h3>Create Risk</h3>

      {/* ✅ USER MESSAGE */}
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
          type="text"
          placeholder="Risk Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Risk Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="" disabled>
            Select Category
          </option>
          <option value="OPERATIONS">OPERATIONS</option>
          <option value="COMPLIANCE">COMPLIANCE</option>
          <option value="VENDOR">VENDOR</option>
          <option value="STAFFING">STAFFING</option>
        </select>

        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Risk"}
        </button>
      </form>
    </div>
  );
}

export default RiskForm;
import { useEffect, useState } from "react";
import ApiClient from "../services/ApiClient";
import { getDashboardSummary } from "../dashboard/DashboardService";
import DashboardCharts from "../dashboard/DashboardCharts";

function LeaderDashboard() {
  const [summary, setSummary] = useState(null);
  const [risks, setRisks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadLeaderData = async () => {
    try {
      const summaryData = await getDashboardSummary();
      setSummary(summaryData);

      const res = await ApiClient.get("/api/risks");
      setRisks(res.data);
    } catch (err) {
      console.error("Failed to load leader dashboard", err);
      setRisks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderData();
  }, []);

  const handleSolutionChange = (id, value) => {
    setRisks((prev) =>
      prev.map((risk) =>
        risk.id === id ? { ...risk, leaderSolution: value } : risk
      )
    );
  };

  const handleSaveSolution = async (risk) => {
    // ✅ FRONTEND VALIDATION
    if (!risk.leaderSolution || !risk.leaderSolution.trim()) {
      setMessage("❌ Please enter a solution before saving.");
      return;
    }

    try {
      setSavingId(risk.id);
      setMessage("");

      await ApiClient.put(`/api/risks/${risk.id}/leader-solution`, {
        ...risk,
        leaderSolution: risk.leaderSolution
      });

      // ✅ SUCCESS MESSAGE
      setMessage("✅ Solution saved successfully.");

      // ✅ AUTO-HIDE MESSAGE
      setTimeout(() => {
        setMessage("");
      }, 3000);

      await loadLeaderData();
    } catch (err) {
      console.error("Failed to save solution", err);
      setMessage("❌ Failed to save solution. Please try again.");
    } finally {
      setSavingId(null);
    }
  };

  if (loading) return <p>Loading leader dashboard...</p>;
  if (!summary) return <p>No data available</p>;

  return (
    <div>
      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card total">
          <div className="card-icon">📊</div>
          <h3>{summary.totalRisks}</h3>
          <p>Total Risks</p>
        </div>

        <div className="summary-card open">
          <div className="card-icon">🟡</div>
          <h3>{summary.openRisks}</h3>
          <p>Open Risks</p>
        </div>

        <div className="summary-card progress">
          <div className="card-icon">🔵</div>
          <h3>{summary.inProgressRisks}</h3>
          <p>In Progress</p>
        </div>

        <div className="summary-card closed">
          <div className="card-icon">✅</div>
          <h3>{summary.closedRisks}</h3>
          <p>Closed Risks</p>
        </div>
      </div>

      {/* ✅ GLOBAL MESSAGE */}
      {message && (
        <p
          className={
            message.startsWith("✅") ? "alert-success" : "alert-error"
          }
        >
          {message}
        </p>
      )}

      {risks.length > 0 && <DashboardCharts risks={risks} />}

      <hr />

      <h3>All Risks</h3>

      <table>
        <thead>
          <tr>
            <th className="email-col">Title</th>
            <th>Description</th>
            <th>Category</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Leader Solution</th>
          </tr>
        </thead>

        <tbody>
          {risks.map((risk) => (
            <tr key={risk.id}>
              <td className="email-col">{risk.title}</td>
              <td>{risk.description}</td>
              <td>{risk.category}</td>
              <td>{risk.severity}</td>

              <td>
                <span
                  className={`status-pill ${
                    risk.status === "OPEN"
                      ? "status-open"
                      : risk.status === "IN_PROGRESS"
                      ? "status-progress"
                      : "status-closed"
                  }`}
                >
                  {risk.status}
                </span>
              </td>

              <td>{risk.createdDate}</td>

              {/* ✅ SOLUTION INPUT */}
              <td>
                <textarea
                  rows="3"
                  value={risk.leaderSolution || ""}
                  onChange={(e) =>
                    handleSolutionChange(risk.id, e.target.value)
                  }
                  placeholder={
                    risk.status === "CLOSED"
                      ? "Risk is closed"
                      : "Enter solution here..."
                  }
                  // disabled={risk.status === "CLOSED"}
                  style={{ width: "100%", marginBottom: "8px" }}
                />

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => handleSaveSolution(risk)}
                  // disabled={
                  //   risk.status === "CLOSED" || savingId === risk.id
                  // }
                >
                  {savingId === risk.id ? "Saving..." : "Save Solution"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeaderDashboard;
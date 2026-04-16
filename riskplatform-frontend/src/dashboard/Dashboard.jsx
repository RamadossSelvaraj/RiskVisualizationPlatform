import { useEffect, useRef, useState } from "react";
import ApiClient from "../services/ApiClient";
import { getDashboardSummary } from "./DashboardService";
import DashboardCharts from "./DashboardCharts";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [risks, setRisks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedStatus, setSelectedStatus] = useState("ALL");

  const tableRef = useRef(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const summaryData = await getDashboardSummary();
        setSummary(summaryData);

        const risksResponse = await ApiClient.get("/api/risks");
        setRisks(risksResponse.data);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
        setRisks([]);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (!summary) return <p>Unable to load dashboard</p>;

  const filteredRisks =
    selectedStatus === "ALL"
      ? risks
      : risks.filter((risk) => risk.status === selectedStatus);

  const handleCardClick = (status) => {
    setSelectedStatus(status);

    setTimeout(() => {
      tableRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  const clearFilter = () => {
    setSelectedStatus("ALL");
  };

  const activeStyle = (status) =>
    selectedStatus === status
      ? { outline: "2px solid #4f46e5" }
      : {};

  return (
    <div>
      <div className="summary-grid">
        <div
          className="summary-card total clickable"
          style={activeStyle("ALL")}
          onClick={() => handleCardClick("ALL")}
        >
          <div className="card-icon">📊</div>
          <h3>{summary.totalRisks}</h3>
          <p>Total Risks</p>
        </div>

        <div
          className="summary-card open clickable"
          style={activeStyle("OPEN")}
          onClick={() => handleCardClick("OPEN")}
        >
          <div className="card-icon">🟡</div>
          <h3>{summary.openRisks}</h3>
          <p>Open Risks</p>
        </div>

        <div
          className="summary-card progress clickable"
          style={activeStyle("IN_PROGRESS")}
          onClick={() => handleCardClick("IN_PROGRESS")}
        >
          <div className="card-icon">🔵</div>
          <h3>{summary.inProgressRisks}</h3>
          <p>In Progress</p>
        </div>

        <div
          className="summary-card closed clickable"
          style={activeStyle("CLOSED")}
          onClick={() => handleCardClick("CLOSED")}
        >
          <div className="card-icon">✅</div>
          <h3>{summary.closedRisks}</h3>
          <p>Closed Risks</p>
        </div>
      </div>

      {/* ✅ CHARTS */}
      {risks.length > 0 && <DashboardCharts risks={filteredRisks} />}

      <hr />

      {/* ✅ TABLE HEADER + META INFO */}
      <div
        ref={tableRef}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "6px"
        }}
      >
        <h3 style={{ margin: 0 }}>
          All Risks{" "}
          {selectedStatus !== "ALL" &&
            `(${selectedStatus.replace("_", " ")})`}
        </h3>

        {selectedStatus !== "ALL" && (
          <span
            className="clear-filter"
            onClick={clearFilter}
          >
            Clear filter ✕
          </span>
        )}
      </div>

      {/* ✅ SHOWING COUNT */}
      <div className="table-meta">
        Showing {filteredRisks.length} of {risks.length} risks
      </div>

      {/* ✅ RISK TABLE */}
      <div className="table-fade">
        {filteredRisks.length === 0 ? (
          <p>No records found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th className="email-col">Title</th>
                <th>Description</th>
                <th>Category</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Created Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredRisks.map((risk) => (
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
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
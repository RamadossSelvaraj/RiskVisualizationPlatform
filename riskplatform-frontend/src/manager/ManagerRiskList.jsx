import { useEffect, useState } from "react";
import ApiClient from "../services/ApiClient";

function ManagerRiskList({ reloadKey, onRiskChanged }) {
  const [risks, setRisks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    title: "",
    category: "",
    status: "",
    date: ""
  });

  const loadRisks = async () => {
    const res = await ApiClient.get("/api/risks");
    setRisks(res.data);
  };

  useEffect(() => {
    loadRisks();
  }, [reloadKey]);

  const handleStatusChange = async (risk, status) => {
    setLoading(true);

    await ApiClient.put(`/api/risks/${risk.id}`, {
      ...risk,
      status
    });

    setLoading(false);
    loadRisks();
    onRiskChanged();
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this risk?"
    );

    if (!confirmDelete) return;

    setLoading(true);
    await ApiClient.delete(`/api/risks/${id}`);
    setLoading(false);

    loadRisks();
    onRiskChanged();
  };

  const filteredRisks = risks.filter((risk) => {
    return (
      risk.title.toLowerCase().includes(filters.title.toLowerCase()) &&
      (filters.category === "" || risk.category === filters.category) &&
      (filters.status === "" || risk.status === filters.status) &&
      (filters.date === "" || risk.createdDate === filters.date)
    );
  });

  return (
    <div>
      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "16px",
          flexWrap: "wrap"
        }}
      >
        <input
          placeholder="Search Title"
          value={filters.title}
          onChange={(e) =>
            setFilters({ ...filters, title: e.target.value })
          }
        />

        <select
          value={filters.category}
          onChange={(e) =>
            setFilters({ ...filters, category: e.target.value })
          }
        >
          <option value="">All Categories</option>
          <option value="OPERATIONS">OPERATIONS</option>
          <option value="VENDOR">VENDOR</option>
          <option value="COMPLIANCE">COMPLIANCE</option>
          <option value="STAFFING">STAFFING</option>
        </select>

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
        >
          <option value="">All Status</option>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="CLOSED">CLOSED</option>
        </select>

        <input
          type="date"
          value={filters.date}
          onChange={(e) =>
            setFilters({ ...filters, date: e.target.value })
          }
        />
      </div>

      {loading && <p>Updating risk...</p>}

      {/* Risk Table */}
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
            <th className="action-col">Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredRisks.length > 0 ? (
            filteredRisks.map((risk) => {
              const hasLeaderSolution =
                risk.leaderSolution &&
                risk.leaderSolution.trim().length > 0;

              return (
                <tr key={risk.id}>
                  <td className="email-col">{risk.title}</td>
                  <td>{risk.description}</td>
                  <td>{risk.category}</td>
                  <td>{risk.severity}</td>

                  {/* ✅ STATUS LOGIC WITH LEADER SOLUTION CHECK */}
                  <td>
                    {risk.status === "CLOSED" ? (
                      <span className="status-pill status-closed">
                        CLOSED
                      </span>
                    ) : (
                      <select
                        value={risk.status}
                        disabled={loading}
                        className="status-dropdown"
                        onChange={(e) =>
                          handleStatusChange(risk, e.target.value)
                        }
                      >
                        <option value="OPEN">OPEN</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option
                          value="CLOSED"
                          disabled={!hasLeaderSolution}
                        >
                          CLOSED
                        </option>
                      </select>
                    )}
                  </td>

                  <td>{risk.createdDate}</td>
                  <td>
                    {risk.leaderSolution || "No solution provided"}
                  </td>

                  <td className="action-col">
                    <button
                      className="btn-danger"
                      disabled={loading}
                      onClick={() => handleDelete(risk.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="8">No records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManagerRiskList;
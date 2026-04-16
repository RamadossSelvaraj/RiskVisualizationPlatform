import { useEffect, useState } from "react";
import ApiClient from "../services/ApiClient";

function AdminRiskList() {
  const [risks, setRisks] = useState([]);

  const loadRisks = () => {
    ApiClient.get("/api/risks").then((res) => setRisks(res.data));
  };

  useEffect(() => {
    loadRisks();
  }, []);

  return (
    <div>
      <h3>All Risks (Read‑Only)</h3>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Category</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Created Date</th>
          </tr>
        </thead>
        <tbody>
          {risks.map((risk) => (
            <tr key={risk.id}>
              <td>{risk.title}</td>
              <td>{risk.description}</td>
              <td>{risk.category}</td>
              <td>{risk.severity}</td>
              <td>{risk.status}</td>
              <td>{risk.createdDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminRiskList;
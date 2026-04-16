import { useState } from "react";
import RiskForm from "../risk/RiskForm";
import ManagerRiskList from "./ManagerRiskList";

function ManagerDashboard() {
  const [showAdd, setShowAdd] = useState(false);
  const [showRisks, setShowRisks] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div>
      <h2>Manager Workspace</h2>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <button
          className="btn-primary"
          onClick={() => setShowAdd(!showAdd)}
        >
          {showAdd ? "Close Add Risk" : "Add Risk"}
        </button>

        <button
          className="btn-secondary"
          onClick={() => setShowRisks(!showRisks)}
        >
          {showRisks ? "Hide Risks" : "View Risks"}
        </button>
      </div>

      {/* Add Risk Form */}
      {showAdd && (
        <RiskForm
          onSuccess={() => {
            setShowAdd(false);
            setShowRisks(true);
            setReloadKey((prev) => prev + 1);
          }}
        />
      )}

      {/* Risk List */}
      {showRisks && (
        <ManagerRiskList
          reloadKey={reloadKey}
          onRiskChanged={() => setReloadKey((prev) => prev + 1)}
        />
      )}
    </div>
  );
}

export default ManagerDashboard;
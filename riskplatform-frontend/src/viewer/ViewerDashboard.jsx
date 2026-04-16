import { useEffect, useState } from "react";
import ApiClient from "../services/ApiClient";
import { getDashboardSummary } from "../dashboard/DashboardService";
import DashboardCharts from "../dashboard/DashboardCharts";

function ViewerDashboard() {
  const [summary, setSummary] = useState(null);
  const [risks, setRisks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadViewerData = async () => {
      try {
        const summaryData = await getDashboardSummary();
        setSummary(summaryData);

        const res = await ApiClient.get("/api/risks");
        setRisks(res.data);
      } catch (err) {
        console.error("Failed to load viewer dashboard", err);
        setRisks([]);
      } finally {
        setLoading(false);
      }
    };

    loadViewerData();
  }, []);

  if (loading) return <p>Loading viewer dashboard...</p>;

  if (!summary) return <p>No data available</p>;

  return (
    <div>
      <h2>Viewer Dashboard</h2>

      <p>Total Risks: {summary.totalRisks}</p>
      <p>Open Risks: {summary.openRisks}</p>
      <p>In Progress Risks: {summary.inProgressRisks}</p>
      <p>Closed Risks: {summary.closedRisks}</p>

      {risks.length > 0 && <DashboardCharts risks={risks} />}
    </div>
  );
}

export default ViewerDashboard;
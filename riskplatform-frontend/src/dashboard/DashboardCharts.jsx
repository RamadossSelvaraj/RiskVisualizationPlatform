import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis
} from "recharts";

const STATUS_COLORS = {
  OPEN: "#f59e0b",
  IN_PROGRESS: "#2563eb",
  CLOSED: "#16a34a"
};

const CATEGORY_COLOR_MAP = {
  VENDOR: "#0ea5e9",
  OPERATIONS: "#7c3aed",
  COMPLIANCE: "#f97316",
  STAFFING: "#14b8a6"
};

const STATUS_ORDER = ["OPEN", "IN_PROGRESS", "CLOSED"];

const STATUS_LABEL_MAP = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  CLOSED: "Closed"
};

function DashboardCharts({ risks }) {
  const statusData = STATUS_ORDER.map((status) => ({
    key: status,
    name: STATUS_LABEL_MAP[status],
    value: risks.filter((r) => r.status === status).length
  }));

  const categoryMap = {};
  risks.forEach((risk) => {
    categoryMap[risk.category] =
      (categoryMap[risk.category] || 0) + 1;
  });

  const categoryData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key]
  }));

  return (
    <div style={{ marginTop: "30px" }}>
      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        
        {/* ✅ STATUS CHART */}
        <div className="summary-card" style={{ flex: 1, minWidth: "320px" }}>
          <h3>Status Distribution</h3>

          {/* ✅ CENTER WRAPPER */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "25px",
              marginRight: "80px"
            }}
          >
            <BarChart width={300} height={260} data={statusData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value">
                {statusData.map((entry) => (
                  <Cell
                    key={entry.key}
                    fill={STATUS_COLORS[entry.key]}
                  />
                ))}
              </Bar>
            </BarChart>
          </div>
        </div>

        {/* ✅ CATEGORY CHART */}
        <div className="summary-card" style={{ flex: 1, minWidth: "320px" }}>
          <h3>Category Distribution</h3>

          {/* ✅ CENTER WRAPPER */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <PieChart width={300} height={260}>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {categoryData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={CATEGORY_COLOR_MAP[entry.name] || "#9ca3af"}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>

          {/* ✅ LEGEND (ALREADY OK) */}
          <div style={{ marginTop: "14px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <span>🟦 Vendor</span>
              <span>🟪 Operations</span>
              <span>🟧 Compliance</span>
              <span>🟩 Staffing</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DashboardCharts;
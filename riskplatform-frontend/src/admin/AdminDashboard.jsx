import Dashboard from "../dashboard/Dashboard";
import AdminRiskList from "./AdminRiskList";
import UserManagement from "./UserManagement";

function AdminDashboard() {
  return (
    <div>
      <h2>Admin Dashboard</h2>

      <Dashboard />

      <hr />

      <AdminRiskList />

      <hr />

      <UserManagement />
    </div>
  );
}

export default AdminDashboard;
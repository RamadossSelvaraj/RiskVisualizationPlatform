import { useState } from "react";
import { getAllUsers, deleteUser } from "./AdminService";
import UserForm from "./UserForm";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [mode, setMode] = useState("");
  const [message, setMessage] = useState("");

  const [filters, setFilters] = useState({
    email: "",
    role: ""
  });

  const loadUsers = async () => {
    const data = await getAllUsers();
    setUsers(data);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    setMessage("");

    try {
      await deleteUser(id);
      setMessage("✅ User deleted successfully.");
      loadUsers();

      // ✅ Auto-hide success message
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (err) {
      setMessage("❌ Failed to delete user. Please try again.");
    }
  };

  const filteredUsers = users
    .filter((u) => u.role !== "ADMIN")
    .filter((u) =>
      u.email.toLowerCase().includes(filters.email.toLowerCase())
    )
    .filter((u) =>
      filters.role === "" || u.role === filters.role
    );

  const getDisplayRole = (role) => {
    if (role === "VIEWER") return "LEADER";
    return role;
  };

  return (
    <div>
      <h2>User Management</h2>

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

      <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <button
          className="btn-primary"
          onClick={() => setMode("add")}
        >
          Add User
        </button>

        <button
          className="btn-secondary"
          onClick={() => {
            setMode("view");
            loadUsers();
          }}
        >
          View Users
        </button>
      </div>

      {/* ✅ ADD USER FORM */}
      {mode === "add" && (
        <UserForm
          onSuccess={() => {
            setMode("");
            loadUsers();
          }}
        />
      )}

      {/* ✅ VIEW USERS */}
      {mode === "view" && (
        <>
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginBottom: "16px",
              flexWrap: "wrap"
            }}
          >
            <input
              placeholder="Search by Email"
              value={filters.email}
              onChange={(e) =>
                setFilters({ ...filters, email: e.target.value })
              }
            />

            <select
              value={filters.role}
              onChange={(e) =>
                setFilters({ ...filters, role: e.target.value })
              }
            >
              <option value="">All Roles</option>
              <option value="MANAGER">MANAGER</option>
              <option value="VIEWER">LEADER</option>
            </select>
          </div>

          <table>
            <thead>
              <tr>
                <th className="email-col">Email</th>
                <th className="role-col">Role</th>
                <th className="action-col">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u) => (
                  <tr key={u.id}>
                    <td className="email-col">{u.email}</td>
                    <td className="role-col">{getDisplayRole(u.role)}</td>
                    <td className="action-col">
                      <button
                        className="btn-danger"
                        onClick={() => handleDelete(u.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default UserManagement;
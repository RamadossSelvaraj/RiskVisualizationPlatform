import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearAuth } from "../auth/authUtils";
import { getRole } from "../auth/authUtils";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const role = getRole();
  const email = localStorage.getItem("userEmail") || "user@example.com";

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    clearAuth();
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const avatarLetter = email.charAt(0).toUpperCase();

  return (
    <header className="topbar">
      {/* LEFT: Brand + Navigation */}
      <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
        {/* Brand */}
        <div className="topbar-title">Risk Platform</div>

        {/* Navigation */}
        <nav style={{ display: "flex", gap: "18px" }}>
          {(role === "ADMIN" || role === "MANAGER" || role === "VIEWER") && (
            <Link
              to="/dashboard"
              style={{
                fontWeight: isActive("/dashboard") ? "700" : "500",
                opacity: isActive("/dashboard") ? 1 : 0.7
              }}
            >
              📊 Dashboard
            </Link>
          )}

          {role === "MANAGER" && (
            <Link
              to="/manager"
              style={{
                fontWeight: isActive("/manager") ? "700" : "500",
                opacity: isActive("/manager") ? 1 : 0.7
              }}
            >
              🧑‍💼 Workspace
            </Link>
          )}

          {role === "ADMIN" && (
            <Link
              to="/admin/users"
              style={{
                fontWeight: isActive("/admin/users") ? "700" : "500",
                opacity: isActive("/admin/users") ? 1 : 0.7
              }}
            >
              👤 Users
            </Link>
          )}

          {role === "VIEWER" && (
            <Link
              to="/leader"
              style={{
                fontWeight: isActive("/leader") ? "700" : "500",
                opacity: isActive("/leader") ? 1 : 0.7
              }}
            >
              🧠 Leader
            </Link>
          )}
        </nav>
      </div>

      {/* RIGHT: Profile + Logout */}
      <div className="account-panel">
        <div className="avatar-circle">{avatarLetter}</div>

        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontSize: "14px", fontWeight: 600 }}>{email}</div>
          <div style={{ fontSize: "12px", opacity: 0.7 }}>
            {role === "ADMIN"
              ? "Admin"
              : role === "MANAGER"
              ? "Manager"
              : "Leader"}
          </div>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;

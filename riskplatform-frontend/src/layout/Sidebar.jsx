import { Link, useLocation } from "react-router-dom";
import { getRole } from "../auth/authUtils";

function Sidebar() {
  const role = getRole();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav>
      <ul>
        {/* ADMIN MENU */}
        {role === "ADMIN" && (
          <>
            <li className={isActive("/dashboard") ? "active" : ""}>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li className={isActive("/admin/users") ? "active" : ""}>
              <Link to="/admin/users">User Management</Link>
            </li>
          </>
        )}

        {/* MANAGER MENU */}
        {role === "MANAGER" && (
          <>
            <li className={isActive("/manager") ? "active" : ""}>
              <Link to="/manager">Workspace</Link>
            </li>
            <li className={isActive("/dashboard") ? "active" : ""}>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          </>
        )}

        {/* LEADER MENU (VIEWER) */}
        {role === "VIEWER" && (
          <li className={isActive("/leader") ? "active" : ""}>
            <Link to="/leader">Dashboard</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Sidebar;
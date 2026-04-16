import { Navigate } from "react-router-dom";
import { isAuthenticated, getRole } from "../auth/authUtils";

function ProtectedRoute({ children, allowedRoles }) {

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(getRole())) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
import { useContext } from "react";
import { authContext } from "../context/AuthContext";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import Loading from "../components/ui/Loding";

const ProtectedRoute = () => {
  const { user, loading } = useContext(authContext);
  const location = useLocation();

  if (loading) {
    return <Loading message="Verifying your traveler profile..." />;
  }

  if (user === null) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

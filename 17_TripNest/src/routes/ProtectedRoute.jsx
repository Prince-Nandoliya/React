import React, { useContext } from "react";
import { authContext } from "../context/AuthContext";
import { Outlet, Navigate } from "react-router-dom";

const ProtectedRoute = () => {
  const { user, loading } = useContext(authContext);

  console.log("pro user", user);

  if (loading) {
    return <h1>Checking Authentication.......</h1>;
  }
  if (user === null) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

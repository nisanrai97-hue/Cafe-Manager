import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, ownerOnly = false }) => {
  const {
    isLoggedIn,
    user,
    loading,
  } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#f8f3ed]">
        <p className="text-[#5b321d] text-lg">
          Loading...
        </p>
      </div>
    );
  }

  // User is not logged in
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Page requires cafe owner
  if (ownerOnly && user?.role !== "owner") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;

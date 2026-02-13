import React from "react";
import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  // check login flag from localStorage
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";

  // not logged in → go to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // logged in → show page
  return children;
};

export default ProtectedRoute;

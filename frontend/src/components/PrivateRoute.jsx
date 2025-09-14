import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // login ke baad token save kiya tha
  return token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

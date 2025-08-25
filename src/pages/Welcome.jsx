import React from "react";
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="container mt-5 text-center">
      <h1>Welcome to Turf Management System</h1>
      <p className="mt-3">Please login or register to continue.</p>
      <div className="mt-4">
        <Link to="/login" className="btn btn-primary me-3">
          Login
        </Link>
        <Link to="/register" className="btn btn-success">
          Register
        </Link>
      </div>
    </div>
  );
};

export default Welcome;

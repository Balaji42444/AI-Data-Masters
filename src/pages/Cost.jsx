import React from "react";
import { Link } from "react-router-dom";

export const Cost = () => {
  return (
    <div className="container text-center mt-5">
      <h2 className="text-primary">Cost Page</h2>
      <p>This page shows cost-related performance metrics.</p>
      <Link to="/" className="btn btn-secondary mt-3">
        ⬅ Back to Performance Metrics
      </Link>
    </div>
  );
};

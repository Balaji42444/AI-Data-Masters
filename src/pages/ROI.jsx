import React from "react";
import { Link } from "react-router-dom";

export const ROI = () => (
  <div className="container text-center mt-5">
    <h2 className="text-primary">ROI Page</h2>
    <p>This page displays ROI performance analysis.</p>
    <Link to="/" className="btn btn-secondary mt-3">⬅ Back</Link>
  </div>
);

import React from "react";
import { Link } from "react-router-dom";

export const ConversionRate = () => (
  <div className="container text-center mt-5">
    <h2 className="text-primary">Conversion Rate Page</h2>
    <p>Details about Conversion metrics go here.</p>
    <Link to="/" className="btn btn-secondary mt-3">⬅ Back</Link>
  </div>
);

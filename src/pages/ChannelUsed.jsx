import React from "react";
import { Link } from "react-router-dom";

export const ChannelUsed = () => (
  <div className="container text-center mt-5">
    <h2 className="text-primary">Channel Used Page</h2>
    <p>Details about Channel Used metrics go here.</p>
    <Link to="/" className="btn btn-secondary mt-3">⬅ Back</Link>
  </div>
);

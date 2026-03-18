import React from "react";
import { Link } from "react-router-dom";

export const AddPerformance = () => {
  const pages = [
    "Cost",
    "ROI",
    "Engagement Score",
    "Channel Used",
    "Campaign Type",
    "Converstion Rate",
  ];

  return (
    <>
      <div style={{
        backgroundImage: "url('./section1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        width: "100%",
        height: "100vh",
      }}>
        <div className="container pt-5">
          <h1 className="text-center mb-5 text-dark fw-bold">Performance Metrics</h1>
          <div className="row g-4">
            {pages.map((page) => (
              <div key={page} className="col-md-4">
                <Link
                  to={`/${page.toLowerCase()}`}
                  className="text-decoration-none"
                >
                  <div className="p-5 m-3 bg-light border rounded shadow-sm text-center hover-shadow">
                    <h5 className="text-dark">{page}</h5>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const SpentVsSales = () => {
    const [formData, setFormData] = useState({
        TV: "",
        radio: "",
        newspaper: "",
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        try {
            const response = await axios.post("http://10.46.116.61:8000/api/sales/", formData);
            setResult(response.data);
        } catch (err) {
            alert("Error fetching sales data");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
        >
            <div className="card p-4 shadow-sm" style={{ width: "400px", borderRadius: "12px" }}>
                <h3 className="text-center mb-4" style={{ color: "#343a40" }}>
                    Predict Sales
                </h3>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">TV Spend</label>
                        <input
                            type="number"
                            name="TV"
                            value={formData.TV}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter TV spending"
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Social Media Spend</label>
                        <input
                            type="number"
                            name="radio"
                            value={formData.radio}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter Social Media spending"
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Newspaper Spend</label>
                        <input
                            type="number"
                            name="newspaper"
                            value={formData.newspaper}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter Newspaper spending"
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-dark w-100" disabled={loading}>
                        {loading ? "Predicting..." : "Predict Sales"}
                    </button>
                </form>

                {result && (
                    <div
                        className="alert alert-success mt-4 text-center"
                        style={{ borderRadius: "8px", fontWeight: "500" }}
                    >
                        Predicted Sales: <span style={{ fontSize: "1.2rem" }}>{result.sales}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SpentVsSales;

import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion, AnimatePresence } from "framer-motion";
import { Upload } from "lucide-react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Modal, Button } from "react-bootstrap";

ChartJS.register(ArcElement, Tooltip, Legend);

const SegmentUploader = () => {
    const [file, setFile] = useState(null);
    const [segments, setSegments] = useState({});
    const [loading, setLoading] = useState(false);

    // For modal
    const [selectedSegment, setSelectedSegment] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const handleFileChange = (e) => setFile(e.target.files[0]);

    const handleUpload = async () => {
        if (!file) return alert("Please select a file first.");
        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await axios.post("http://10.46.116.61:8000/api/segment/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setSegments(response.data);
        } catch (error) {
            console.error("Upload failed:", error);
            alert("Upload failed. Please check backend.");
        } finally {
            setLoading(false);
        }
    };

    // Handle Pie chart click
    const handleChartClick = (segment, data) => {
        setSelectedSegment({ segment, data });
        setShowModal(true);
    };

    return (
        <div className="d-flex flex-column align-items-center justify-content-center p-4 mb-5" style={{ minHeight: "100vh" }}>
            <motion.h1
                className="text-center fw-bold mt-5"
                style={{
                    zIndex: "88"
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Cluster Your Data, Discover Hidden Segments
            </motion.h1>
            <motion.h5
                className="text-center mb-4 fw-bold"
                style={{
                    zIndex: "88"
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Data Cluster's
            </motion.h5>
            <div className="p-4 shadow-sm bg-white rounded-4" style={{ width: "70%", maxWidth: "700px", zIndex: "88" }}>
                <h3 className="text-center mb-3 fw-bold text-dark">Segment Analysis Dashboard</h3>
                <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
                    <input
                        type="file"
                        accept=".csv,.xlsx"
                        className="form-control"
                        style={{ maxWidth: "60%" }}
                        onChange={handleFileChange}
                    />
                    <button onClick={handleUpload} className="btn btn-dark" disabled={loading}>
                        <Upload size={18} className="me-2" />
                        {loading ? "Uploading..." : "Upload"}
                    </button>
                </div>
            </div>

            <div className="container my-5 pb-5">
                <div className="d-flex flex-wrap justify-content-center gap-5">
                    <AnimatePresence>
                        {Object.entries(segments).map(([segment, data], index) => {
                            const chartData = {
                                labels: Object.keys(data).filter(k => k !== "label" && k !== "count"),
                                datasets: [
                                    {
                                        data: Object.values(data).filter(v => typeof v === "number"),
                                        backgroundColor: [
                                            "#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f",
                                            "#edc948", "#b07aa1", "#ff9da7", "#9c755f", "#bab0ac"
                                        ],
                                    },
                                ],
                            };

                            return (
                                <motion.div
                                    key={segment}
                                    className="position-relative d-flex flex-column align-items-center"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    transition={{ delay: index * 0.1, type: "spring", stiffness: 120 }}
                                    style={{
                                        width: "250px",
                                        borderRadius: "50%",
                                        background: "#fff",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        boxShadow: "0px 8px 25px rgba(0,0,0,0.15)",
                                        padding: "15px",
                                        cursor: "pointer" // indicate clickable
                                    }}
                                    onClick={() => handleChartClick(segment, data)}
                                >

                                    <div style={{ width: "200px" }}>
                                        <Pie data={chartData} />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>

            {/* Modal for Segment Details */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Segment Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedSegment && (
                        <div>
                            <h5>{selectedSegment.segment} ({selectedSegment.data.count})</h5>
                            {Object.entries(selectedSegment.data).map(([key, value]) => {
                                if (key === "label" || key === "count") return null;
                                return (
                                    <p key={key} style={{ margin: "0.2rem 0" }}>
                                        <strong>{key.replace(/_/g, " ")}:</strong> {typeof value === "number" ? value.toFixed(2) : value}
                                    </p>
                                );
                            })}
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default SegmentUploader;

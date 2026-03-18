import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { FaUpload, FaFileExcel, FaDownload } from "react-icons/fa";

const ExcelClean = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [cleanedFileUrl, setCleanedFileUrl] = useState(null);
    const [message, setMessage] = useState("");

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile && (uploadedFile.name.endsWith(".xlsx") || uploadedFile.name.endsWith(".xls") || uploadedFile.name.endsWith(".csv"))) {
            setFile(uploadedFile);
            setMessage("");
        } else {
            setFile(null);
            setMessage("Please upload a valid Excel file (.xlsx or .xls or .csv)");
        }
    };

    const handleClean = async () => {
        if (!file) {
            setMessage("Please upload an Excel file first.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await axios.post("http://10.46.116.61:8000/api/clean-csv/", formData, {
                responseType: "blob",
                headers: { "Content-Type": "multipart/form-data" },
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            setCleanedFileUrl(url);
            setMessage("File cleaned successfully!");
        } catch (error) {
            setMessage("Error cleaning file. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = () => {
        if (cleanedFileUrl) {
            const link = document.createElement("a");
            link.href = cleanedFileUrl;
            link.download = "cleaned_file.csv";
            link.click();
        }
    };

    return (
        <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
            <img src="/design_1.svg" alt="" className="position-fixed" style={{
                top: "-25%"
            }} />
            <img src="/design_1.svg" alt="" className="position-fixed" style={{
                top: "-50%",
                right: "1%"
            }} />
            <motion.h1
                className="text-center fw-bold mt-5"
                style={{
                    zIndex:"88"
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Because Every marketing Strategy Starts With Clean Data
            </motion.h1>
            <motion.h5
                className="text-center mb-4 fw-bold"
                style={{
                    zIndex:"88"
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Dataset Cleaner & Standardizer
            </motion.h5>
            <motion.div
                className="card shadow-lg p-4 text-center"
                style={{ width: "60vw", borderRadius: "20px" }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h4 className="mb-3 text-dark fw-bold">Excel Cleaner</h4>

                <div
                    className="p-4 border rounded mb-3 bg-white"
                    style={{
                        borderStyle: "dashed",
                        borderWidth: "2px",
                        borderColor: "#007bff",
                    }}
                >
                    <FaFileExcel size={40} className="text-success mb-2" />
                    <input
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleFileChange}
                        className="form-control"
                    />
                </div>

                <button
                    className="btn btn-dark w-100 mb-3"
                    onClick={handleClean}
                    disabled={loading}
                >
                    {loading ? (
                        <span>Cleaning...</span>
                    ) : (
                        <>
                            <FaUpload className="me-2" />
                            Clean & Standardize
                        </>
                    )}
                </button>

                <AnimatePresence>
                    {cleanedFileUrl && (
                        <motion.button
                            className="btn btn-success w-100"
                            onClick={handleDownload}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <FaDownload className="me-2" />
                            Download Cleaned File
                        </motion.button>
                    )}
                </AnimatePresence>

                {message && (
                    <p className="mt-3 text-muted" style={{ fontSize: "0.9rem" }}>
                        {message}
                    </p>
                )}
            </motion.div>
        </div>
    );
};

export default ExcelClean;

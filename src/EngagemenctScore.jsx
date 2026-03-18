import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion, AnimatePresence } from "framer-motion";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

const EngagementScore = () => {
    const [formData, setFormData] = useState({
        Company: "Innovate Industries",
        Campaign_Type: "Email",
        Target_Audience: "Men 18-24",
        Duration: "30 days",
        Channel_Used: "Google Ads",
        Location: "Chicago",
        Customer_Segment: "Health & Wellness",
        Conversion_Rate: 0.04,
        Acquisition_Cost: 16174,
        ROI: 6.29,
        Clicks: 506,
        Impressions: 1922,
        Language: "Spanish",
        Date: "2021-01-01",
    });

    const [prediction, setPrediction] = useState(null);
    const [aiSuggestion, setAiSuggestion] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setAiSuggestion("Analyzing market trends...");
        setShowPopup(true);

        try {
            const res = await axios.post("http://10.237.157.61:8000/api/predict/", formData);
            let pred = res.data.prediction || res.data;
            console.log(res);
            
            // if (Array.isArray(pred)) pred = pred[0];
            // const numericPred = parseFloat(pred);
            setPrediction(pred ? null : pred);

            const prompt = `
        The following campaign data and engagement score are given:
        ${JSON.stringify({ ...formData, prediction: pred }, null, 2)}

        Analyze and provide:
        1. Market trend analysis
        2. Key reasons for engagement level
        3. Actionable marketing strategies
        4. Short summary of insights
      `;

            const response = await fetch(import.meta.env.VITE_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": import.meta.env.VITE_API_KEY,
                },
                body: JSON.stringify({
                    contents: [{ role: "user", parts: [{ text: prompt }] }],
                }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error?.message || "Gemini API Error");

            const text =
                data.candidates?.[0]?.content?.parts?.[0]?.text
                    ?.replace(/\*\*(.*?)\*\*/g, "$1") // remove **bold**
                    ?.trim() || "No AI suggestion received.";

            setAiSuggestion(text);
        } catch (error) {
            console.error("Error:", error);
            setAiSuggestion("⚠️ Error: Unable to fetch marketing insights.");
        } finally {
            setLoading(false);
        }
    };

    // ✅ Clean markdown and HTML symbols
    const cleanText = (text) => {
        if (!text) return "";
        return text
            .replace(/<[^>]+>/g, "")
            .replace(/[#*>\-\+]/g, "")
            .replace(/\n\s*\n/g, "\n")
            .trim();
    };

    // ✅ Print dialog PDF function
    const downloadPDF = () => {
        const printWindow = window.open("", "PRINT", "height=600,width=800");
        if (printWindow) {
            printWindow.document.write(`<html><head><title>Campaign Report</title>`);
            printWindow.document.write(`<style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { font-size: 24px; margin-bottom: 10px; }
        h2 { font-size: 20px; margin-top: 20px; }
        p { font-size: 16px; line-height: 1.5; white-space: pre-wrap; }
      </style>`);
            printWindow.document.write(`</head><body>`);
            printWindow.document.write(`<h1>Campaign Engagement Report</h1>`);
            console.log(prediction);
            
            printWindow.document.write(`<h2>Predicted Engagement Score: ${prediction?.toFixed(2) || "N/A"}</h2>`);
            printWindow.document.write(`<h2>AI Marketing Insights:</h2>`);
            printWindow.document.write(`<p>${cleanText(aiSuggestion)}</p>`);
            printWindow.document.write(`</body></html>`);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
        }
    };

    // ✅ Word download function
    const downloadWord = async () => {
        const doc = new Document({
            sections: [
                {
                    properties: {},
                    children: [
                        new Paragraph({ children: [new TextRun({ text: "Campaign Engagement Report", bold: true, size: 28 })] }),
                        new Paragraph({ children: [new TextRun({ text: `Predicted Engagement Score: ${prediction?.toFixed(2) || "N/A"}`, size: 24 })] }),
                        new Paragraph({ children: [new TextRun({ text: "AI Marketing Insights:", bold: true, size: 24 })] }),
                        ...cleanText(aiSuggestion)
                            .split("\n")
                            .map((line) => new Paragraph({ children: [new TextRun({ text: line, size: 22 })] })),
                    ],
                },
            ],
        });

        const blob = await Packer.toBlob(doc);
        saveAs(blob, "Campaign_Report.docx");
    };

    return (
        <div className="container-fluid py-5 text-dark min-vh-100">
            <img src="/design_1.svg" alt="" className="position-absolute" style={{
                top:"-15%"
            }} />
            <img src="/design_1.svg" alt="" className="position-absolute" style={{
                top:"10%",
                right:"1%"
            }} />
            <motion.h1
                className="text-center fw-bold mt-5"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Forecast Engagement, Fine-tune Success
            </motion.h1>
            <motion.h5
                className="text-center mb-4 fw-bold"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Campaign Engagement Prediction
            </motion.h5>

            <motion.form
                onSubmit={handleSubmit}
                className="card p-4 shadow-sm border-0 mx-auto"
                style={{ maxWidth: "85vw" }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="row g-4">
                    {/* Left column */}
                    <div className="col-md-6">
                        {[
                            { label: "Company", name: "Company", options: ["Innovate Industries", "NexGen Systems", "Alpha Innovations", "DataTech Solutions", "TechCorp"] },
                            { label: "Campaign Type", name: "Campaign_Type", options: ["Email", "Influencer", "Display", "Search", "Social Media"] },
                            { label: "Target Audience", name: "Target_Audience", options: ["Men 18-24", "Women 35-44", "Men 25-34", "All Ages", "Women 25-34"] },
                            { label: "Duration", name: "Duration", options: ["15 days", "30 days", "45 days", "60 days"] },
                            { label: "Channel Used", name: "Channel_Used", options: ["Google Ads", "YouTube", "Instagram", "Website", "Facebook", "Email"] },
                            { label: "Conversion Rate", name: "Conversion_Rate" },
                            { label: "Date", name: "Date" },
                        ].map((field) =>
                            field.options ? (
                                <div key={field.name}>
                                    <label className="form-label mt-2">{field.label}</label>
                                    <select className="form-select" name={field.name} value={formData[field.name]} onChange={handleChange}>
                                        {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                            ) : (
                                <div key={field.name} className="mt-3">
                                    <label className="form-label">{field.label}</label>
                                    <input type={field.name === "Date" ? "date" : "text"} className="form-control" name={field.name} value={formData[field.name]} onChange={handleChange} />
                                </div>
                            )
                        )}
                    </div>

                    {/* Right column */}
                    <div className="col-md-6">
                        {[
                            { label: "Location", name: "Location", options: ["Chicago", "New York", "Los Angeles", "Miami", "Houston"] },
                            { label: "Customer Segment", name: "Customer_Segment", options: ["Health & Wellness", "Fashionistas", "Outdoor Adventurers", "Foodies", "Tech Enthusiasts"] },
                            { label: "Acquisition Cost", name: "Acquisition_Cost" },
                            { label: "Clicks", name: "Clicks" },
                            { label: "Impressions", name: "Impressions" },
                            { label: "ROI", name: "ROI" },
                            { label: "Language", name: "Language" },
                        ].map((field) =>
                            field.options ? (
                                <div key={field.name}>
                                    <label className="form-label mt-2">{field.label}</label>
                                    <select className="form-select" name={field.name} value={formData[field.name]} onChange={handleChange}>
                                        {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                            ) : (
                                <div key={field.name} className="mt-3">
                                    <label className="form-label">{field.label}</label>
                                    <input type={field.name === "Language" ? "text" : "number"} step={field.name === "ROI" || field.name === "Acquisition_Cost" || field.name === "Clicks" || field.name === "Impressions" ? "0.01" : undefined} className="form-control" name={field.name} value={formData[field.name]} onChange={handleChange} />
                                </div>
                            )
                        )}
                    </div>

                    <div className="col-12 text-center mt-4">
                        <button type="submit" className="w-100 btn btn-dark px-5 py-2" disabled={loading}>
                            {loading ? "Analyzing..." : "Submit"}
                        </button>
                    </div>
                </div>
            </motion.form>

            {/* Popup Modal */}
            <AnimatePresence>
                {showPopup && (
                    <motion.div className="modal fade show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.5)" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div className="modal-dialog modal-lg modal-dialog-centered" initial={{ scale: 0.8, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 50 }} transition={{ duration: 0.4 }}>
                            <div className="modal-content border-0 shadow-lg">
                                <div className="modal-header bg-dark text-white">
                                    <h5 className="modal-title fw-bold">🧠 Marketing Analysis</h5>
                                    <button type="button" className="btn-close btn-close-white" onClick={() => setShowPopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    {loading ? (
                                        <motion.div className="text-center py-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}>
                                            <div className="spinner-border text-dark mb -3" role="status"></div>
                                            <p className="fw-bold">Analyzing your campaign data...</p>
                                        </motion.div>
                                    ) : (
                                        <>
                                            {prediction !== null && (
                                                <div className="alert alert-info text-center">
                                                    <strong>Predicted Engagement Score:</strong> {prediction ? prediction.toFixed(2) : "N/A"}
                                                </div>
                                            )}
                                            <div className="p-3" style={{ whiteSpace: "pre-line", lineHeight: "1.7" }}>
                                                {cleanText(aiSuggestion)}
                                            </div>
                                            <div className="row mt-4">
                                                <div className="col-6 p-2">
                                                    <button className="btn w-100 btn-dark" onClick={downloadPDF}>Download PDF</button>
                                                </div>
                                                <div className="col-6 p-2">
                                                    <button className="btn w-100 btn-outline-dark" onClick={downloadWord}>Download Word</button>

                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default EngagementScore;

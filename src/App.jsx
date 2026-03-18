import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { AddPerformance } from "./AddPerformance";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

// Import all 6 pages
import { Cost } from "./pages/Cost";
import { ROI } from "./pages/ROI";
import { ChannelUsed } from "./pages/ChannelUsed";
import { CampaignType } from "./pages/CampaignType";
import { ConversionRate } from "./pages/ConversionRate";
import { Home } from "./Home";
import EngagementScore from "./EngagemenctScore";
import ModernNavbar from "./components/Navbar/Navbar";
import { ChatbotMain } from "./components/Chatbot/ChatbotMain";
import ChatbotUI from "./ChatbotUI";
import ExcelClean from "./ExcelClean";
import Segment from "./Segment";
import SpentVsSales from "./SpentVsSales";

const App = () => {
  return (
    <Router>
      <ModernNavbar/>
      <ChatbotMain/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campaign engagement prediction" element={<EngagementScore />} />
        <Route path="/chatbot" element={<ChatbotUI />} />
        <Route path="/clean and standarize" element={<ExcelClean />} />
        <Route path="/segment" element={<Segment />} />
        <Route path="/sales" element={<SpentVsSales />} />

        <Route path="/preformance visualization dashboard" element={<AddPerformance />} />
        <Route path="/cost" element={<Cost />} />
        <Route path="/roi" element={<ROI />} />
        <Route path="/channel used" element={<ChannelUsed />} />
        <Route path="/campaign type" element={<CampaignType />} />
        <Route path="/converstion rate" element={<ConversionRate />} />
      </Routes>
    </Router>
  );
};

export default App;
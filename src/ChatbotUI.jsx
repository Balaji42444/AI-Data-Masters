import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaPaperPlane } from "react-icons/fa";
import axios from "axios";

const ChatbotUI = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);


    try {
      const response = await axios.post("http://10.46.116.61:8000/api/nlp/", {
        message: input,
      });

      const botReply =
        response.data?.reply || "🤖 This is a sample API response.";
      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Unable to reach server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="d-flex flex-column align-items-center justify-content-center ">
      <img src="/design_1.svg" alt="" className="position-fixed" style={{
      }} />
     
      {/* Chat Area */}
      <div
        className="d-flex flex-column align-items-center mb-4 pt-5 mt-5 "
        style={{
          width: "75vw",
          height: "70vh",
          overflowY: "auto",
          borderRadius: "10px",
          padding: "10px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          zIndex:"88"
        }}

      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 my-1 rounded-3 ${msg.sender === "user"
              ? "bg-secondary text-white align-self-end"
              : "bg-dark text-light align-self-start"
              }`}
            style={{ maxWidth: "70%", wordWrap: "break-word" }}
          >
            {msg.text}
          </div>
        ))}
        {loading && <div className="text-muted mt-2">Thinking...</div>}
        <div ref={messagesEndRef} />
      </div>

      <div
        className="d-flex border rounded-pill blur"
        style={{ width: "75vw", borderRadius: "10px",zIndex:"88"   }}
      >
        <input
          type="text"
          className="form-control py-3 border-0 rounded-pill blur"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="btn btn-dark d-flex align-items-center justify-content-center rounded-pill"
          style={{ width: "60px" }}
          onClick={sendMessage}
          disabled={loading}
        >
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
};

export default ChatbotUI;

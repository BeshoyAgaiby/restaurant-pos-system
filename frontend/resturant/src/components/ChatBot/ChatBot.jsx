import React, { useContext, useState } from "react";
import "./ChatBot.css";
import { ApiContext } from "../../context/AppContext";

export default function ChatBot({ showChat, setShowChat }) {
  const { sendMessage } = useContext(ApiContext);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  async function handleSend() {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = input;

    setInput("");

    try {
      const data = await sendMessage(currentMessage);

      const aiMessage = {
        role: "assistant",
        content: data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.log(err);
    }
  }

  if (!showChat) {
    return (
      <button
        className="chat-icon"
        onClick={() => setShowChat(true)}
      >
        <i className="fa-solid fa-robot"></i>
      </button>
    );
  }

  return (
    <div className="chat-container">

      <div className="chat-header d-flex justify-content-between align-items-center">

        <span>
          🤖 Ai Agent
        </span>

        <button
          className="btn btn-sm btn-light"
          onClick={() => setShowChat(false)}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

      </div>

      <div className="chat-body">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${
              msg.role === "user" ? "user-message": "ai-message"
            }`}
          >
            {msg.content}
          </div>
        ))}

      </div>

      <div className="chat-footer">

        <input
          type="text"
          placeholder="اكتب رسالتك..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button onClick={handleSend}>
          <i className="fa-solid fa-paper-plane"></i>
        </button>

      </div>

    </div>
  );
}
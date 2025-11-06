"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface Message {
  role: "user" | "bot";
  text: string;
}

const NewChat = () => {
   const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hello! How’s it going? What can I help you with today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      const botMsg: Message = { role: "bot", text: data.reply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: Message = { role: "bot", text: "⚠️ Error connecting to the backend." };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-screen bg-[#f8f6fa]">
      <div className="w-full max-w-2xl p-4 overflow-y-auto flex-1 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm ${
                msg.role === "user"
                  ? "bg-[#4c3b5f] text-white rounded-br-none"
                  : "bg-white text-gray-800 shadow-sm rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="w-full max-w-2xl p-4 border-t border-gray-200 bg-white">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#4c3b5f]"
          />
          <button
            onClick={handleSend}
            className="bg-[#4c3b5f] text-white rounded-full p-2 hover:bg-[#3b2e4b] transition"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewChat

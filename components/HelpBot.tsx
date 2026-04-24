"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function HelpBot() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const getReply = (text: string) => {
    const q = text.toLowerCase();

    if (q.includes("smart") && q.includes("classic")) {
      return "Smart Booking gives best low-crowd slot automatically. Classic Booking lets you choose slot manually.";
    }

    if (q.includes("book")) {
      return "Enter ration card number, verify details, choose booking type, confirm slot, and get token.";
    }

    if (q.includes("token")) {
      return "Go to Booking History or Dashboard to view your token.";
    }

    if (q.includes("cancel")) {
      return "Open My Booking page and click cancel booking.";
    }

    if (q.includes("hello") || q.includes("hi")) {
      return "Hello! How can I help you today?";
    }

    return "Please contact support or ask about booking, token, smart booking, classic booking.";
  };

  const handleSend = () => {
    if (!question.trim()) return;
    setAnswer(getReply(question));
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-4 rounded-full shadow-lg z-50"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-20 right-5 w-80 bg-white rounded-xl shadow-2xl border z-50">
          <div className="flex justify-between items-center p-3 border-b bg-blue-600 text-white rounded-t-xl">
            <h3 className="font-semibold">Help Assistant</h3>
            <button onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="p-3 min-h-[180px]">
            <p className="text-sm text-gray-500 mb-2">
              Ask: booking, token, smart booking...
            </p>

            {question && (
              <div className="mb-2 text-sm">
                <b>You:</b> {question}
              </div>
            )}

            {answer && (
              <div className="text-sm bg-gray-100 p-2 rounded-lg">
                <b>Bot:</b> {answer}
              </div>
            )}
          </div>

          <div className="flex gap-2 p-3 border-t">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type question..."
              className="flex-1 border rounded-lg px-3 py-2 text-sm"
            />

            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-3 rounded-lg"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
import { useState } from "react";
import Layout from "../components/Layout.jsx";
import { Disclaimer, PageHead } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { chatMessages } from "../demoData.js";

// The patient's chat with their doctor. Sending adds the message to the page;
// there is no chat API yet.
export default function Chat() {
  useRequireRole("Patient");
  const [messages, setMessages] = useState(chatMessages);
  const [text, setText] = useState("");

  function send(event) {
    event.preventDefault();
    if (!text.trim()) return;

    setMessages([
      ...messages,
      { from: "me", text: text.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    ]);
    setText("");
  }

  return (
    <Layout role="Patient">
      <PageHead title="Chat" sub="Send text messages to your doctor." />

      <div className="card chat-card mt-16">
        <div className="chat-head">
          <span className="avatar" style={{ background: "#e3e9f7", color: "#3c4b8a" }}>ON</span>
          <div>
            <div style={{ fontWeight: 700 }}>Dr. Omar Nabil</div>
            <div className="small muted">Hepatology</div>
          </div>
        </div>

        <div className="chat-body">
          <span className="chat-date">12 Nov 2026</span>
          {messages.map((message, index) => (
            <div key={index} className={"bubble " + (message.from === "me" ? "me" : "them")}>
              {message.text}
              <span className="time">{message.time}</span>
            </div>
          ))}
        </div>

        <form className="chat-input" onSubmit={send}>
          <input
            className="input"
            placeholder="Type your message"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button className="btn" type="submit">Send</button>
        </form>
        <p className="chat-note">Text messages only. Files and images cannot be sent. Only you and your doctor can see this chat.</p>
      </div>

      <Disclaimer />
    </Layout>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { Disclaimer, PageHead } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { conversations } from "../demoData.js";

// The doctor's messages: a list of conversations on the left, the open one on the right.
export default function DoctorMessages() {
  useRequireRole("Doctor");
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(0);
  const [all, setAll] = useState(conversations);
  const [text, setText] = useState("");

  const open = all[openIndex];

  function send(event) {
    event.preventDefault();
    if (!text.trim()) return;

    const updated = [...all];
    updated[openIndex] = {
      ...open,
      messages: [
        ...open.messages,
        { from: "me", text: text.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ],
    };
    setAll(updated);
    setText("");
  }

  return (
    <Layout role="Doctor">
      <PageHead title="Messages" sub="Read and reply to messages from your patients." />

      <div className="grid mt-16" style={{ gridTemplateColumns: "300px 1fr" }}>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <h2 style={{ padding: "18px 18px 8px", fontSize: 16 }}>Conversations</h2>

          {all.map((conversation, index) => (
            <div
              key={conversation.name}
              className={"conv" + (index === openIndex ? " active" : "")}
              onClick={() => setOpenIndex(index)}
            >
              <span className="avatar" style={{ background: "#e3e9f7", color: "#3c4b8a", width: 32, height: 32, fontSize: 12 }}>
                {conversation.name.split(" ").map((part) => part[0]).join("")}
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="conv-name">{conversation.name}</div>
                <div className="conv-text">{conversation.preview}</div>
              </div>
              <div style={{ marginLeft: "auto", textAlign: "right" }}>
                <div className="conv-time">{conversation.time}</div>
                {conversation.unread > 0 && <div className="conv-badge" style={{ marginLeft: "auto", marginTop: 6 }}>{conversation.unread}</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="card chat-card" style={{ padding: 0 }}>
          <div className="chat-head">
            <span className="avatar" style={{ background: "#e3e9f7", color: "#3c4b8a" }}>{open.name.split(" ").map((p) => p[0]).join("")}</span>
            <div>
              <div style={{ fontWeight: 700 }}>{open.name}</div>
              <div className="small muted">Patient</div>
            </div>
            <button className="btn btn-sm right" onClick={() => navigate("/doctor/record")}>Open record</button>
          </div>

          <div className="chat-body">
            <span className="chat-date">12 Nov 2026</span>
            {open.messages.map((message, index) => (
              <div key={index} className={"bubble " + (message.from === "me" ? "me" : "them")}>
                {message.text}
                <span className="time">{message.time}</span>
              </div>
            ))}
          </div>

          <form className="chat-input" onSubmit={send}>
            <input className="input" placeholder="Type your reply" value={text} onChange={(event) => setText(event.target.value)} />
            <button className="btn" type="submit">Send reply</button>
          </form>
          <p className="chat-note">Text messages only. Files and images cannot be sent.</p>
        </div>
      </div>

      <Disclaimer />
    </Layout>
  );
}

import { useEffect, useRef, useState } from "react";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function ChatBox({ dealId }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      try {
        const all = await api.getChat(dealId);
        if (!cancelled) setMessages(all);
      } catch {
        // ignore transient poll errors
      }
    }

    refresh();
    const interval = setInterval(refresh, 3000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [dealId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  async function handleSend(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    setSending(true);
    try {
      const msg = await api.sendChat(dealId, draft.trim());
      setMessages((m) => [...m, msg]);
      setDraft("");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="chat-box">
      <div className="chat-messages" ref={scrollRef}>
        {messages.length === 0 && (
          <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Сообщений пока нет.</p>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`chat-msg ${m.senderId === user.id ? "mine" : ""}`}>
            {m.senderId !== user.id && <div className="sender">{m.sender?.displayName}</div>}
            {m.body}
          </div>
        ))}
      </div>
      <form className="chat-input-row" onSubmit={handleSend}>
        <input placeholder="Написать…" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button className="btn btn-sm" disabled={sending}>
          →
        </button>
      </form>
    </div>
  );
}

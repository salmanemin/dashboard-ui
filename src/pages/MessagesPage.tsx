import { useState } from "react";
import { Check, Mail } from "lucide-react";
import type { MessageRecord } from "@/data/mockData";
import { Avatar, PageHeading } from "@/components/common/DashboardPrimitives";
import { mockDashboardService } from "@/services/mockDashboardService";
import { useToast } from "@/components/layout/ToastContext";

const initialMessages = mockDashboardService.listMessages();

export function MessagesPage() {
  const [items, setItems] = useState<MessageRecord[]>(initialMessages);
  const [selectedId, setSelectedId] = useState(initialMessages[0]?.id ?? "");
  const selected = items.find((message) => message.id === selectedId) ?? items[0];
  const notify = useToast();

  const chooseMessage = (message: MessageRecord) => {
    setSelectedId(message.id);
    setItems((current) => current.map((item) => item.id === message.id ? { ...item, unread: false } : item));
  };

  const toggleReadState = () => {
    if (!selected) return;
    const unread = !selected.unread;
    setItems((current) => current.map((item) => item.id === selected.id ? { ...item, unread } : item));
    notify(unread ? "Message marked as unread" : "Message marked as read");
  };

  const markAllRead = () => {
    setItems((current) => current.map((item) => ({ ...item, unread: false })));
    notify("All messages marked as read");
  };

  return (
    <>
      <PageHeading
        eyebrow="INBOX"
        title="Messages"
        description="Customer conversations, kept close at hand."
        action={<button className="btn" onClick={markAllRead}><Check size={14} />Mark all read</button>}
      />
      <section className="card message-layout">
        <div className="message-list" aria-label="Customer messages">
          {items.map((message) => (
            <button
              className={`message-row ${selected?.id === message.id ? "selected" : ""} ${message.unread ? "unread" : ""}`}
              key={message.id}
              aria-current={selected?.id === message.id ? "true" : undefined}
              onClick={() => chooseMessage(message)}
            >
              <Avatar initials={message.initials} />
              <span style={{ minWidth: 0, flex: 1, textAlign: "left" }}>
                <span style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <strong style={{ fontSize: 11 }}>{message.sender}</strong><small className="muted">{message.time}</small>
                </span>
                <span className="message-subject" style={{ display: "block", fontSize: 11, marginTop: 5 }}>
                  {message.subject}
                  {message.unread && <span aria-label="Unread" style={{ display: "inline-block", width: 6, height: 6, background: "hsl(var(--primary))", borderRadius: 9, marginLeft: 7, verticalAlign: "middle" }} />}
                </span>
                <span className="muted" style={{ display: "block", fontSize: 10, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: 4 }}>{message.preview}</span>
              </span>
            </button>
          ))}
        </div>
        {selected ? (
          <article className="message-body">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <div className="eyebrow">{selected.time} · CUSTOMER MESSAGE</div>
                <h2 style={{ fontSize: 20, margin: "5px 0 12px", letterSpacing: "-.03em" }}>{selected.subject}</h2>
                <div className="person"><Avatar initials={selected.initials} /><div style={{ fontSize: 11 }}><strong>{selected.sender}</strong><div className="muted">Customer</div></div></div>
              </div>
              <button className="btn" onClick={toggleReadState}>{selected.unread ? "Mark read" : "Mark unread"}</button>
            </div>
            <div style={{ height: 1, background: "hsl(var(--border))", margin: "22px 0" }} />
            <p style={{ fontSize: 13, lineHeight: 1.9, whiteSpace: "pre-line" }}>{selected.body}</p>
            <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => notify("Reply composer is ready to connect to your messaging service")}><Mail size={14} />Reply to message</button>
          </article>
        ) : <div className="message-body muted">Your inbox is empty.</div>}
      </section>
    </>
  );
}

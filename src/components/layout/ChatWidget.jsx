"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { api } from "@/lib/api";

const WELCOME = {
  role: "assistant",
  text: "Hi! I'm CaterPro Assistant. Tell me about your event, guest count and budget, and I'll suggest packages from our platform.",
};

const SUGGESTIONS = [
  "Birthday party for 80 guests, budget 40,000 BDT",
  "How does payment work?",
  "What is included in wedding packages?",
];

// Turns **bold** text into <strong> without using dangerouslySetInnerHTML.
function renderText(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>
  );
}

export default function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  // The assistant is for customers browsing the site; hide it on login/register.
  if (pathname === "/login" || pathname === "/register") return null;

  async function send(text) {
    const message = (text ?? input).trim();
    if (!message || loading) return;
    setInput("");
    const history = messages.filter((m) => m !== WELCOME).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setLoading(true);
    try {
      const data = await api.post("/ai/chat", { message, history });
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "assistant", text: error.message || "Sorry, I could not answer right now.", error: true }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-pine-700 px-4 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-pine-800" aria-label="Open CaterPro Assistant">
          <MessageCircle className="h-5 w-5" /> <span className="hidden sm:inline">Ask CaterPro Assistant</span>
        </button>
      )}

      {open && (
        <section className="fixed inset-x-3 bottom-3 z-50 flex h-[min(34rem,calc(100vh-5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-lift sm:inset-x-auto sm:right-5 sm:w-[380px]" aria-label="CaterPro Assistant chat">
          <header className="flex items-center justify-between bg-pine-800 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-turmeric-400 text-pine-900"><Bot className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-bold leading-tight">CaterPro Assistant</p>
                <p className="text-xs text-pine-200">Package and booking help</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-md p-1 hover:bg-pine-700"><X className="h-5 w-5" /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-paper p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "rounded-br-sm bg-pine-700 text-white" : m.error ? "rounded-bl-sm border border-chili-100 bg-chili-50 text-chili-700" : "rounded-bl-sm border border-line bg-white"}`}>
                  {renderText(m.text)}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-line bg-white px-4 py-3" aria-label="Assistant is typing">
                  <span className="typing-dot h-2 w-2 rounded-full bg-pine-400" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-pine-400" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-pine-400" />
                </div>
              </div>
            )}
            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-pine-200 bg-white px-3 py-1.5 text-left text-xs text-pine-800 hover:bg-pine-50">{s}</button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-line bg-white p-3">
            <label htmlFor="chat-input" className="sr-only">Your message</label>
            <input id="chat-input" className="input" placeholder="Describe your event..." value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} />
            <button className="btn-primary px-3" disabled={loading || !input.trim()} aria-label="Send message"><Send className="h-4 w-4" /></button>
          </form>
        </section>
      )}
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the AirFilterBudget.com AI Advisor. Ask me how to compare 1, 3, or 5-year purifier ownership costs, find exact replacement filter codes, or size a purifier for your room.",
      suggestedOptions: [
        "Levoit Core 300 vs Coway AP-1512HH 5-year cost?",
        "How much electricity does a purifier use 24/7?",
        "Best low-filter-cost purifier for a 400 sq ft bedroom",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("afb-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("afb_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "afb-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("afb_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  async function sendMessage(textToSend?: string) {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          session_id: sessionId,
          visitor_id: visitorIdRef.current,
          page_url: window.location.href,
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id && !sessionId) {
        setSessionId(String(data.session_id));
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Try our 1, 3 & 5-Year Air Purifier Cost Calculator on the home page to compare hardware, filters, and electricity!",
          suggestedOptions: Array.isArray(data?.suggested_options) ? data.suggested_options : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection issue — please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AirFilterBudget AI Advisor"
          className="shine flex items-center gap-2.5 rounded-full bg-[#0f4c5c] px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-[#09323d]"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#14b8a6]" />
          <span>Purifier AI Advisor</span>
        </button>
      ) : (
        <div className="flex h-[470px] w-[345px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#dce6e3] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#09323d] px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-bold">AirFilterBudget AI Advisor</p>
              <p className="text-[11px] text-teal-200/80">1/3/5-Yr Cost & Filter Help</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-teal-200 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#f6faf9] p-3.5 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0f4c5c] text-white"
                      : "border border-[#dce6e3] bg-white text-[#111827]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && m.suggestedOptions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#dce6e3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0f4c5c] hover:border-[#0d9488]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs italic text-[#6b7280]">Thinking...</div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-[#dce6e3] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about purifier costs or filters..."
              className="flex-1 rounded-xl border border-[#dce6e3] px-3 py-2 text-xs text-[#111827] focus:border-[#0d9488] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0d9488] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#0f766e] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

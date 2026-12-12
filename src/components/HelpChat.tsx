"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  GREETING_REPLY,
  QUICK_QUESTIONS,
  getBotReply,
} from "@/lib/help-bot";

type Msg = { from: "bot" | "user"; text: string };

/**
 * Help chatbot widget for the /help page — rule-based FAQ bot, no API.
 * Open/close toggle, quick-reply chips, free-text input, Enter to send.
 */
export default function HelpChat() {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: GREETING_REPLY },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [
      ...m,
      { from: "user", text: q },
      { from: "bot", text: getBotReply(q) },
    ]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-navy px-6 py-4 text-[15px] font-bold text-white shadow-sm transition hover:brightness-110"
      >
        <span aria-hidden>💬</span> Chat with us — ask about delivery, EBT,
        orders &amp; more
      </button>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 bg-navy px-4 py-3.5 sm:px-5">
        <p className="min-w-0">
          <span className="block truncate text-[15.5px] font-bold text-white">
            💬 Mega Mart Help
          </span>
          <span className="block text-[12.5px] text-white/70">
            Answers instantly — no waiting
          </span>
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close chat"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white transition hover:bg-white/15"
        >
          ✕
        </button>
      </div>

      <div
        ref={listRef}
        className="flex h-[320px] flex-col gap-2.5 overflow-y-auto bg-[#f4f6f8] px-4 py-4 sm:h-[360px] sm:px-5"
        aria-live="polite"
      >
        {messages.map((m, i) => (
          <p
            key={i}
            className={
              m.from === "bot"
                ? "max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[14.5px] leading-relaxed text-ink shadow-sm"
                : "max-w-[85%] self-end rounded-2xl rounded-br-md bg-navy px-3.5 py-2.5 text-[14.5px] leading-relaxed text-white"
            }
          >
            {m.text}
          </p>
        ))}
      </div>

      <div className="border-t border-line px-4 pb-4 pt-3 sm:px-5">
        <div className="flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => send(q)}
              className="rounded-full border border-navy/25 bg-white px-3 py-1.5 text-[13px] font-semibold text-navy transition hover:bg-navy hover:text-white"
            >
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
          <label htmlFor="help-chat-input" className="sr-only">
            Type your question
          </label>
          <input
            id="help-chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question…"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-amber px-5 py-3 text-[15px] font-bold text-[#231a00] transition hover:brightness-95"
          >
            Send
          </button>
        </form>
        <p className="mt-2 text-[12.5px] text-muted">
          For anything else, email{" "}
          <a
            href="mailto:orders@americanmegamart.com"
            className="font-bold text-navy underline"
          >
            orders@americanmegamart.com
          </a>
        </p>
      </div>
    </div>
  );
}

// (FALLBACK_REPLY lives in "@/lib/help-bot" — import it from there.)

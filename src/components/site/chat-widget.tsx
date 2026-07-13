"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, MessageCircle, Flame, Sparkles, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const GREETING: Message = {
  role: "assistant",
  content:
    "¡Hola! 🔥 Soy Marvin, el recepcionista AI de Fogo de Chão. Puedo ayudarte con horarios, ubicación, la experiencia rodizio y reservar tu mesa. ¿En qué puedo ayudarte?",
};

const QUICK_PROMPTS = [
  "¿Cuál es el horario?",
  "¿Dónde están ubicados?",
  "¿Cómo funciona el rodizio?",
  "Quiero reservar una mesa",
  "¿Qué cortes tienen?",
];

export function ChatWidget() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([GREETING]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [unread, setUnread] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new messages
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Focus input when opening
  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
      setUnread(false);
    }
  }, [open]);

  // Show a subtle pulse after 6s if user hasn't opened the chat
  React.useEffect(() => {
    const t = setTimeout(() => {
      if (!open) setUnread(true);
    }, 6000);
    return () => clearTimeout(t);
  }, [open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = { role: "user", content: trimmed };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Error");
      }
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Disculpa, tuve un problema técnico. 🥲 Puedes llamarnos al +591 3 333 4444 o intentar de nuevo en un momento.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <>
      {/* Floating button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 15 }}
        className="fixed bottom-5 right-5 z-[70]"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.button
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              onClick={() => setOpen(false)}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-charcoal border border-gold/40 text-gold hover:bg-gold/10 transition-colors shadow-lg"
              aria-label="Cerrar chat"
            >
              <X className="h-6 w-6" />
            </motion.button>
          ) : (
            <motion.button
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              onClick={() => setOpen(true)}
              className={`relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold to-ember text-charcoal shadow-lg ember-glow hover:scale-105 transition-transform ${
                unread ? "animate-pulse" : ""
              }`}
              aria-label="Abrir chat"
            >
              <MessageCircle className="h-6 w-6" strokeWidth={1.8} />
              {unread && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 border-2 border-charcoal flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">1</span>
                </span>
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-3 left-3 sm:left-auto sm:right-5 sm:w-[400px] z-[70] flex flex-col bg-card/95 backdrop-blur-xl border border-gold/25 rounded-sm shadow-2xl ember-glow overflow-hidden"
            style={{ maxHeight: "min(75vh, 600px)" }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 bg-gradient-to-r from-charcoal via-charcoal to-card border-b border-gold/20">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-ember">
                <Flame className="h-5 w-5 text-charcoal" strokeWidth={1.8} />
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-card" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display text-base text-cream leading-none">Marvin</h3>
                  <Sparkles className="h-3 w-3 text-gold" />
                </div>
                <p className="text-[10px] text-emerald-400/80 mt-0.5 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Recepcionista AI · En línea
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-cream/50 hover:text-gold transition-colors p-1"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[200px]"
              style={{ scrollbarWidth: "thin" }}
            >
              {messages.map((m, i) => (
                <MessageBubble key={i} message={m} />
              ))}
              {loading && (
                <div className="flex items-start gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-ember">
                    <Flame className="h-3.5 w-3.5 text-charcoal" strokeWidth={1.8} />
                  </div>
                  <div className="bg-card/60 border border-gold/15 rounded-sm rounded-tl-none px-3.5 py-2.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Quick prompts (only show at start) */}
            {messages.length <= 1 && !loading && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => sendMessage(p)}
                    className="text-[11px] px-2.5 py-1.5 rounded-full border border-gold/25 bg-gold/5 text-cream/80 hover:bg-gold/15 hover:text-gold hover:border-gold/50 transition-all"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-3 py-3 border-t border-gold/15 bg-charcoal/50"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu mensaje…"
                disabled={loading}
                className="flex-1 bg-background/60 border border-gold/20 text-cream placeholder:text-cream/30 rounded-full px-4 py-2.5 text-sm focus-visible:outline-none focus-visible:border-gold disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-charcoal hover:bg-gold/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Enviar"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : ""}`}
    >
      {/* Avatar */}
      <div
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
          isUser
            ? "bg-card border border-gold/30"
            : "bg-gradient-to-br from-gold to-ember"
        }`}
      >
        {isUser ? (
          <span className="text-[10px] font-semibold text-gold">Tú</span>
        ) : (
          <Flame className="h-3.5 w-3.5 text-charcoal" strokeWidth={1.8} />
        )}
      </div>
      {/* Bubble */}
      <div
        className={`max-w-[78%] px-3.5 py-2.5 rounded-sm text-sm leading-relaxed ${
          isUser
            ? "bg-gold text-charcoal rounded-tr-none font-medium"
            : "bg-card/60 border border-gold/15 text-cream rounded-tl-none"
        }`}
      >
        {message.content}
      </div>
    </motion.div>
  );
}

"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, GraduationCap } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string };

const WELCOME =
  "Assalam o Alaikum. I’m the center’s automated assistant. Ask about classes, timings, admissions or the English course.";
const CHIPS = ["Class timings", "Admissions", "English course", "Where are you located?"];

function Rich({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((ln, i) => {
        const bullet = /^\s*[-*•]\s+/.test(ln);
        const clean = ln.replace(/^\s*[-*•]\s+/, "");
        const parts = clean.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
          p.startsWith("**") && p.endsWith("**") ? <strong key={j}>{p.slice(2, -2)}</strong> : <Fragment key={j}>{p}</Fragment>
        );
        return bullet ? (
          <span className="cb-li" key={i}>• {parts}</span>
        ) : (
          <Fragment key={i}>{parts}{i < lines.length - 1 && <br />}</Fragment>
        );
      })}
    </>
  );
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: t }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.reply) {
        setMsgs([...next, { role: "assistant", content: data.reply }]);
      } else if (res.status === 429) {
        setMsgs([...next, { role: "assistant", content: "You’re sending messages very fast. Please wait a minute and try again." }]);
      } else {
        throw new Error("fail");
      }
    } catch {
      setMsgs([
        ...next,
        { role: "assistant", content: `The assistant is not available right now. Please call or WhatsApp us on ${SITE.phone}.` },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button className="cb-launch" onClick={() => setOpen(true)} aria-label="Open chat assistant">
          <MessageCircle size={28} aria-hidden />
          <span className="cb-launch__txt">Chat with us</span>
        </button>
      )}

      {open && (
        <section className="cb" role="dialog" aria-label="Sir Wasif chat assistant">
          <header className="cb-head">
            <span className="cb-av"><GraduationCap size={22} aria-hidden /></span>
            <div>
              <strong>Ask Sir Wasif Tuition Center</strong>
              <small><i aria-hidden /> Automated assistant</small>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={22} /></button>
          </header>

          <div className="cb-log" ref={logRef} role="log" aria-live="polite">
            <p className="cb-msg cb-msg--bot">{WELCOME}</p>
            {msgs.length === 0 && (
              <div className="cb-chips">
                {CHIPS.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}
              </div>
            )}
            {msgs.map((m, i) => (
              <p key={i} className={`cb-msg ${m.role === "user" ? "cb-msg--me" : "cb-msg--bot"}`}>
                <Rich text={m.content} />
              </p>
            ))}
            {busy && <p className="cb-msg cb-msg--bot cb-typing" aria-label="Assistant is typing"><i /><i /><i /></p>}
          </div>

          <form className="cb-form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <label htmlFor="cb-in" className="sr">Your message</label>
            <input id="cb-in" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question" maxLength={500} autoComplete="off" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send message"><Send size={18} /></button>
          </form>
          <a className="cb-wa" href={waLink("Assalam o Alaikum! I have a question.")} target="_blank" rel="noopener noreferrer">
            Prefer a person? Message us on WhatsApp
          </a>
        </section>
      )}
    </>
  );
}

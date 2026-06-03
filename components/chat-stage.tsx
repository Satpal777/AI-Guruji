"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MotionButton } from "./motion-button";

const suggestions = ["Explain a concept", "Draft a message", "Plan my week"];
const demoPrompt = "Help me turn a rough idea into a practical launch plan.";
const demoReply =
  "Start with the user, the first promise, and one measurable outcome. I can shape a roadmap, write the first announcement, and list the tradeoffs before you commit.";

type DemoStatus = "userTyping" | "userSending" | "guruTyping" | "ready";

type ChatBubble = {
  id: string;
  role: "user" | "guruji";
  content: string;
};

function TypingIndicator() {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="chat-message max-w-[92%] rounded-2xl rounded-tl-md border border-border bg-surface-soft px-5 py-4 text-sm font-medium leading-relaxed text-foreground"
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="sr-only">AI Guruji is typing</span>
      <span aria-hidden="true" className="flex items-center gap-1.5">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </span>
    </motion.div>
  );
}

function ChatBubbleView({ message }: { message: ChatBubble }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={
        isUser
          ? "chat-message ml-auto max-w-[86%] rounded-2xl rounded-tr-md bg-navy px-5 py-4 text-sm font-semibold leading-relaxed text-white"
          : "chat-message max-w-[92%] rounded-2xl rounded-tl-md border border-border bg-surface-soft px-5 py-4 text-sm font-medium leading-relaxed text-foreground"
      }
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {message.content}
    </motion.div>
  );
}

export default function ChatStage() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<ChatBubble[]>([]);
  const [status, setStatus] = useState<DemoStatus>("userTyping");
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();
  const isReady = status === "ready";

  useEffect(() => {
    const handlePrompt = (event: Event) => {
      const nextPrompt = (event as CustomEvent<string>).detail;
      setPrompt(nextPrompt);
      document.getElementById("prompt")?.focus();
    };

    window.addEventListener("set-chat-prompt", handlePrompt);
    return () => window.removeEventListener("set-chat-prompt", handlePrompt);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms);
        timers.push(id);
      });

    const typePrompt = async (text: string) => {
      for (let index = 1; index <= text.length; index += 1) {
        if (cancelled) return;
        setPrompt(text.slice(0, index));
        await wait(30);
      }
    };

    const runIntro = async () => {
      if (reduceMotion) {
        setMessages([
          { id: "demo-user", role: "user", content: demoPrompt },
          { id: "demo-guruji", role: "guruji", content: demoReply },
        ]);
        setPrompt("");
        setStatus("ready");
        return;
      }

      setStatus("userTyping");
      await wait(420);
      await typePrompt(demoPrompt);

      if (cancelled) return;
      setStatus("userSending");
      await wait(420);
      setMessages([{ id: "demo-user", role: "user", content: demoPrompt }]);
      setPrompt("");

      await wait(360);
      if (cancelled) return;
      setStatus("guruTyping");

      await wait(1250);
      if (cancelled) return;
      setMessages((currentMessages) => [
        ...currentMessages,
        { id: "demo-guruji", role: "guruji", content: demoReply },
      ]);
      setStatus("ready");
      inputRef.current?.focus();
    };

    runIntro();

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [reduceMotion]);

  const handleSubmit = () => {
    if (!isReady) return;

    if (!prompt.trim()) {
      inputRef.current?.focus();
      return;
    }

    const userPrompt = prompt.trim();

    setMessages((currentMessages) => [
      ...currentMessages,
      { id: `user-${Date.now()}`, role: "user", content: userPrompt },
    ]);
    setPrompt("");
    setStatus("guruTyping");

    window.setTimeout(() => {
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: `guruji-${Date.now()}`,
          role: "guruji",
          content:
            "Good. I would first clarify the goal, then turn it into a simple plan with next actions you can use today.",
        },
      ]);
      setStatus("ready");
      inputRef.current?.focus();
    }, reduceMotion ? 0 : 1100);
  };

  const statusLabel =
    status === "userTyping"
      ? "Typing a sample"
      : status === "userSending"
        ? "Sending"
        : status === "guruTyping"
          ? "Guruji is typing"
          : "Ready for you";

  return (
    <div className="chat-stage relative z-10 mx-auto w-full max-w-[640px] fade-in-up delay-200 lg:mr-0">
      <div className="solid-panel relative overflow-hidden rounded-2xl bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-soft px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="chat-status-dot size-2.5 rounded-full bg-accent" />
            <span className="text-sm font-bold text-foreground">AI Guruji chat</span>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-muted">
            {statusLabel}
          </span>
        </div>
        <div className="relative space-y-5 bg-surface p-5 sm:p-6">
          <div className="min-h-[15rem] space-y-5">
            <AnimatePresence initial={false}>
              {messages.map((message) => (
                <ChatBubbleView key={message.id} message={message} />
              ))}
              {status === "guruTyping" ? <TypingIndicator key="typing" /> : null}
            </AnimatePresence>
          </div>
          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            {suggestions.map((item) => (
              <button
                type="button"
                disabled={!isReady}
                onClick={() => {
                  setPrompt(item);
                  inputRef.current?.focus();
                }}
                className="intent-chip rounded-xl border border-border bg-white px-4 py-3 text-left text-xs font-bold text-foreground transition hover:border-accent hover:bg-surface-soft focus:outline-none focus:ring-2 focus:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
                key={item}
              >
                {item}
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-border">
                  <div className="h-full w-2/3 rounded-full bg-accent" />
                </div>
              </button>
            ))}
          </div>
          <form
            id="start"
            className="mt-4 rounded-2xl border border-border bg-white p-2 transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent"
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmit();
            }}
          >
            <label className="sr-only" htmlFor="prompt">
              Ask AI Guruji
            </label>
            <div className="flex items-center gap-3">
              <input
                aria-describedby="prompt-empty"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm font-semibold text-foreground outline-none placeholder:text-muted"
                id="prompt"
                name="prompt"
                readOnly={!isReady}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder={isReady ? "Ask in English or Hindi..." : "Watch Guruji answer first..."}
                ref={inputRef}
                type="text"
                value={prompt}
              />
              <MotionButton
                className="shrink-0 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-strong focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:bg-muted"
                disabled={!isReady || !prompt.trim()}
                type="submit"
              >
                {status === "userTyping"
                  ? "Typing"
                  : status === "userSending"
                    ? "Sending"
                    : status === "guruTyping"
                      ? "Wait"
                      : "Ask"}
              </MotionButton>
            </div>
            {!prompt ? (
              <p className="px-4 pb-2 text-xs font-medium text-muted" id="prompt-empty">
                Try a question, a draft, a study topic, or a decision you need
                to make.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </div>
  );
}

import React from "react";

export type Message = {
  id: string;
  role: "user" | "ai";
  content: string;
};

export default function ChatMessageList({ messages }: { messages: Message[] }) {
  if (messages.length === 0) {
    return (
      <div className="flex min-h-full flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
          <span className="text-xl font-black" aria-hidden="true">
            AI
          </span>
        </div>
        <h2 className="mb-2 text-2xl font-bold text-foreground">
          Welcome to AI Guruji
        </h2>
        <p className="max-w-md text-muted">
          Start a conversation by typing a message below. Ask for guidance,
          draft content, or plan your next move.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`chat-message max-w-[85%] px-5 py-4 text-sm font-medium leading-relaxed ${
              message.role === "user"
                ? "rounded-2xl rounded-tr-sm bg-navy font-semibold text-white"
                : "rounded-2xl rounded-tl-sm border border-border bg-surface-soft text-foreground"
            }`}
          >
            {message.content}
          </div>
        </div>
      ))}
    </div>
  );
}

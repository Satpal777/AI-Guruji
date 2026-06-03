"use client";

import React, { useState, useRef, useEffect } from "react";
import ChatMessageList, { Message } from "./chat-message-list";
import ChatInputArea from "./chat-input-area";
import { useAskAi } from "@/hooks/api";

export default function DashboardChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [threadId, setThreadId] = useState<string | undefined>();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { ask } = useAskAi();

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: Message = { id: Date.now().toString(), role: "user", content };
    setMessages((prev) => [...prev, userMessage]);
    setIsThinking(true);

    try {
      const data = await ask({ question: content, threadId });
      setThreadId(data.threadId);
      
      // Add AI response
      const aiMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        role: "ai", 
        content: data.message || "No response received." 
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: "Sorry, I encountered an error while processing your request. Please try again."
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="relative flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden">
      <div
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 md:px-8 md:py-8"
        ref={scrollRef}
      >
        <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-end pb-6">
          <ChatMessageList messages={messages} />
          {isThinking && (
            <div className="mt-6 flex justify-start">
              <div className="chat-message flex items-center gap-2 rounded-2xl rounded-tl-sm border border-border bg-surface-soft px-5 py-4 text-sm text-muted">
                <span className="flex gap-1">
                  <span className="size-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="size-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="size-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
                Guruji is thinking...
              </div>
            </div>
          )}
        </div>
      </div>
      <ChatInputArea onSendMessage={handleSendMessage} isThinking={isThinking} />
    </div>
  );
}

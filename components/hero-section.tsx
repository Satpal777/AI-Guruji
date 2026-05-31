import React from "react";
import ChatStage from "./chat-stage";

export default function HeroSection() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-84px)] w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pb-20">
      <div className="hero-copy max-w-3xl">
        <p className="hero-kicker mb-5 inline-flex rounded-full border border-border px-3 py-1 text-sm text-muted">
          One assistant for thinking, writing, learning, and planning
        </p>
        <h1 className="hero-title max-w-4xl text-balance text-5xl font-semibold leading-[0.96] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
          Ask anything. Get a clear next step.
        </h1>
        <p className="hero-text mt-7 max-w-2xl text-pretty text-lg leading-8 text-muted sm:text-xl">
          AI Guruiji is an all-purpose AI chatbot built for everyday guidance:
          answers, drafts, explanations, ideas, and decisions in one focused conversation.
        </p>
        <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            className="motion-button inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            href="#start"
          >
            Start a conversation
          </a>
          <a
            className="motion-button inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            href="#capabilities"
          >
            View capabilities
          </a>
        </div>
      </div>
      <ChatStage />
    </section>
  );
}

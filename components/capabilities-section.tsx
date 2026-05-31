"use client";

import React from "react";
import { CapabilityIcon } from "./icons";

const capabilities = [
  {
    icon: "learn",
    title: "Learn without friction",
    titleHindi: "\u091c\u094d\u091e\u093e\u0928",
    copy: "Break down hard topics, compare viewpoints, and turn notes into a study path you can follow.",
    prompt: "Explain a complex science or tech concept in simple words.",
  },
  {
    icon: "write",
    title: "Write with purpose",
    titleHindi: "\u0938\u0902\u091a\u093e\u0930",
    copy: "Draft messages, proposals, summaries, and replies with a tone that fits the moment.",
    prompt: "Draft a professional response to a project schedule update request.",
  },
  {
    icon: "plan",
    title: "Plan the next move",
    titleHindi: "\u092f\u094b\u091c\u0928\u093e",
    copy: "Turn scattered tasks into a roadmap, study schedule, launch checklist, or decision matrix.",
    prompt: "Create a balanced weekly study plan.",
  },
  {
    icon: "think",
    title: "Pressure-test ideas",
    titleHindi: "\u0935\u093f\u091a\u093e\u0930",
    copy: "Explore possibilities, spot weak assumptions, and refine concepts before you spend time building.",
    prompt: "Help me brainstorm features for a new web application.",
  },
];

export default function CapabilitiesSection() {
  const handleCapabilityClick = (promptText: string) => {
    const event = new CustomEvent("set-chat-prompt", { detail: promptText });
    window.dispatchEvent(event);

    const element = document.getElementById("start");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="capabilities" className="relative border-y border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:px-10 lg:py-28">
        <div className="relative max-w-xl">
          <h2 className="text-balance text-4xl font-black leading-tight text-foreground sm:text-5xl">
            Useful help, shaped around real work.
          </h2>
          <p className="mt-5 text-lg font-medium leading-8 text-muted">
            The experience stays close to the conversation, with prompts that
            show range without forcing visitors through a dense feature tour.
          </p>
          <div className="mt-8 h-1.5 w-32 rounded-full bg-gradient-to-r from-accent via-primary to-navy" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities.map(({ icon, title, titleHindi, copy, prompt }) => (
            <button
              type="button"
              onClick={() => handleCapabilityClick(prompt)}
              className="capability-card rounded-2xl border border-border bg-surface-soft p-6 text-left focus:outline-none focus:ring-2 focus:ring-accent"
              key={title}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <CapabilityIcon name={icon} />
                <span className="devanagari-text rounded-full bg-white px-3 py-1 text-sm font-semibold text-muted">
                  {titleHindi}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-foreground">{title}</h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-muted">
                {copy}
              </p>
              <span className="mt-5 inline-flex text-sm font-bold text-accent-strong">
                Use this prompt
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

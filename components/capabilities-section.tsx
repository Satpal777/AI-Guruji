import React from "react";
import { CapabilityIcon } from "./icons";

const capabilities = [
  {
    icon: "learn",
    title: "Learn faster",
    copy: "Turn complex topics into plain explanations, examples, and study notes.",
  },
  {
    icon: "write",
    title: "Write clearly",
    copy: "Draft emails, summaries, posts, proposals, and replies with the right tone.",
  },
  {
    icon: "plan",
    title: "Plan decisions",
    copy: "Compare options, structure next steps, and make tradeoffs easier to see.",
  },
  {
    icon: "think",
    title: "Think aloud",
    copy: "Use the chat as a patient partner for brainstorming and refining ideas.",
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
            Built for the messy middle of any question.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities.map(({ icon, title, copy }) => (
            <article className="capability-card rounded-[0.875rem] bg-background p-5" key={title}>
              <CapabilityIcon name={icon} />
              <h3 className="text-lg font-semibold tracking-[-0.015em]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

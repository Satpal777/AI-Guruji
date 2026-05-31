import React from "react";
import { CulturalPanel } from "./bharat-visuals";
import { CodeMandala, DecisionCompass, JaliWindow } from "./line-drawings";

const useCases = [
  {
    title: "For students",
    copy: "Explain a topic, make notes, create a revision plan, and ask follow-up questions.",
    visual: <JaliWindow />,
  },
  {
    title: "For builders",
    copy: "Turn an idea into features, compare technical choices, and plan the first release.",
    visual: <CodeMandala />,
  },
  {
    title: "For work",
    copy: "Draft emails, summarize long material, prepare updates, and make decisions clearer.",
    visual: <DecisionCompass />,
  },
];

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
        <div>
          <h2 className="text-balance text-4xl font-black leading-tight text-foreground sm:text-5xl">
            One assistant for study, work, and building.
          </h2>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-muted">
            Start with a question, a rough draft, a document, or a plan. AI
            Guruji helps you make it clearer and ready to use.
          </p>
        </div>
        <CulturalPanel />
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {useCases.map((item) => (
          <article
            className="use-case-tile relative min-h-64 overflow-hidden rounded-2xl border border-border bg-surface p-6 text-foreground"
            key={item.title}
          >
            <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-2xl bg-surface-soft text-primary/55">
              {item.visual}
            </div>
            <h3 className="text-xl font-extrabold leading-tight">
              {item.title}
            </h3>
            <p className="mt-4 text-sm font-medium leading-7 text-muted">
              {item.copy}
            </p>
          </article>
        ))}
      </div>
      <div className="mt-16 rounded-2xl border border-border bg-surface-soft p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
        <div>
          <h2 className="text-2xl font-black text-foreground sm:text-3xl">
            Start with one useful answer.
          </h2>
          <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-muted">
            No feature maze, no inflated promise. Ask a question, then shape the
            result into the next step.
          </p>
        </div>
        <a
          className="motion-button mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-strong focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface-soft lg:mt-0"
          href="#start"
        >
          Ask AI Guruji
        </a>
      </div>
    </section>
  );
}

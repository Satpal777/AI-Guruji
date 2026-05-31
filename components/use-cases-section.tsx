import React from "react";
import { TileSignal } from "./icons";

const useCases = [
  "Summarize a document into decisions and action items.",
  "Create a workout, meal, study, or project plan.",
  "Rewrite rough thoughts into polished, useful language.",
];

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
      <div className="grid gap-5 md:grid-cols-3">
        {useCases.map((text) => (
          <div className="use-case-tile relative flex min-h-32 items-end overflow-hidden rounded-[0.875rem] border border-border p-5 pr-16 text-lg font-medium tracking-[-0.015em]" key={text}>
            <TileSignal />
            <span className="relative">{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

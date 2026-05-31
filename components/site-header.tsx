import React from "react";
import { GuruijiMark } from "./icons";

export default function SiteHeader() {
  return (
    <header className="site-header mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <a className="flex items-center gap-3" href="#" aria-label="AI Guruiji home">
        <GuruijiMark />
        <span className="text-sm font-semibold tracking-tight">AI Guruiji</span>
      </a>
      <nav className="hidden items-center gap-7 text-sm text-muted md:flex" aria-label="Primary navigation">
        <a className="transition hover:text-foreground" href="#capabilities">
          Capabilities
        </a>
        <a className="transition hover:text-foreground" href="#use-cases">
          Use cases
        </a>
        <a className="transition hover:text-foreground" href="#start">
          Start
        </a>
      </nav>
      <a
        className="motion-button rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        href="#start"
      >
        Start chat
      </a>
    </header>
  );
}

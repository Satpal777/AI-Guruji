import React from "react";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { GuruijiMark } from "./icons";

export default function SiteHeader() {
  return (
    <header className="solid-header sticky top-0 z-50 flex h-[72px] w-full items-center px-5 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          className="flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
          href="#"
        >
          <GuruijiMark />
          <span className="text-lg font-extrabold text-foreground sm:text-xl">
            AI Guruji
          </span>
        </a>
        <div className="flex items-center gap-3 sm:gap-5">
          <nav className="hidden gap-1 rounded-full border border-border bg-surface/80 p-1 text-sm font-semibold text-muted md:flex">
            <a
              href="#capabilities"
              className="rounded-full px-4 py-2 transition hover:bg-surface-soft hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            >
              What it helps with
            </a>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="rounded-full px-4 py-2 transition hover:bg-surface-soft hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent">
                  Login
                </button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <a
                href="/dashboard"
                className="rounded-full px-4 py-2 transition hover:bg-surface-soft hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                Dashboard
              </a>
            </Show>
          </nav>
          <Show when="signed-in">
            <UserButton />
          </Show>
          <a
            className="motion-button relative inline-flex items-center justify-center rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-navy-deep focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background sm:px-5"
            href="#start"
          >
            Ask now
          </a>
        </div>
      </div>
    </header>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { GuruijiMark, CapabilityIcon } from "./icons";

export default function DashboardSidebar() {
  return (
    <aside className="z-20 flex w-full items-center justify-between border-b border-border bg-surface px-4 py-3 md:sticky md:top-0 md:h-dvh md:w-72 md:shrink-0 md:flex-col md:items-stretch md:border-b-0 md:border-r md:px-0 md:py-0">
      <div className="flex min-w-0 items-center gap-3 md:block">
        <div className="flex items-center gap-3 md:border-b md:border-border md:p-5">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="scale-75">
              <GuruijiMark />
            </div>
            <span className="text-xl font-bold text-foreground">Guruji</span>
          </Link>
        </div>
        <nav className="hidden p-4 md:block md:space-y-2">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg bg-surface-soft px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-border focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <div className="size-5 scale-[0.6] text-accent origin-center">
              <CapabilityIcon name="think" />
            </div>
            New Chat
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted transition hover:bg-surface-soft hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <div className="size-5 scale-[0.6] origin-center">
              <CapabilityIcon name="write" />
            </div>
            Drafts
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted transition hover:bg-surface-soft hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <div className="size-5 scale-[0.6] origin-center">
              <CapabilityIcon name="plan" />
            </div>
            Plans
          </Link>
        </nav>
      </div>

      <div className="flex items-center justify-between md:border-t md:border-border md:p-5">
        <div className="flex items-center gap-3">
          <UserButton />
          <Link href="/" className="text-sm font-semibold text-muted hover:text-foreground">
            Back to Home
          </Link>
        </div>
      </div>
    </aside>
  );
}

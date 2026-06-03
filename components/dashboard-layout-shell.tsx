import React from "react";
import DashboardSidebar from "./dashboard-sidebar";
import { BharatBackdrop } from "./bharat-visuals";

export default function DashboardLayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="page-shell relative isolate flex h-dvh max-h-dvh flex-col overflow-hidden bg-background text-foreground md:flex-row">
      <BharatBackdrop />
      <DashboardSidebar />
      <main className="flex min-h-0 flex-1 overflow-hidden">{children}</main>
    </div>
  );
}

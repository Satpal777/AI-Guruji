import { auth } from "@clerk/nextjs/server";
import DashboardLayoutShell from "@/components/dashboard-layout-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect({ unauthenticatedUrl: "/sign-in" });

  return <DashboardLayoutShell>{children}</DashboardLayoutShell>;
}

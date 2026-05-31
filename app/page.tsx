import React from "react";
import { BackgroundDrawings } from "@/components/icons";
import SiteHeader from "@/components/site-header";
import HeroSection from "@/components/hero-section";
import CapabilitiesSection from "@/components/capabilities-section";
import UseCasesSection from "@/components/use-cases-section";
import SiteFooter from "@/components/site-footer";

export default function Home() {
  return (
    <div className="page-shell relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <BackgroundDrawings />
      <SiteHeader />
      <main>
        <HeroSection />
        <CapabilitiesSection />
        <UseCasesSection />
      </main>
      <SiteFooter />
    </div>
  );
}

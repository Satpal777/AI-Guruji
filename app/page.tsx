import React from "react";
import SiteHeader from "@/components/site-header";
import HeroSection from "@/components/hero-section";
import CapabilitiesSection from "@/components/capabilities-section";
import IdentitySection from "@/components/identity-section";
import UseCasesSection from "@/components/use-cases-section";
import SiteFooter from "@/components/site-footer";
import { BharatBackdrop } from "@/components/bharat-visuals";

export default function Home() {
  return (
    <div className="page-shell relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <BharatBackdrop />
      <SiteHeader />
      <main>
        <HeroSection />
        <IdentitySection />
        <CapabilitiesSection />
        <UseCasesSection />
      </main>
      <SiteFooter />
    </div>
  );
}

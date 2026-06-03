"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import ChatStage from "./chat-stage";
import { MotionLink } from "./motion-button";

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pb-24">
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                rotate: 360,
                scale: [1, 1.035, 1],
              }
        }
        className="bharat-motif absolute right-[-18%] top-4 h-[38rem] w-[38rem] rounded-full opacity-80 pointer-events-none -z-10"
        transition={
          reduceMotion
            ? undefined
            : {
                rotate: { duration: 90, repeat: Infinity, ease: "linear" },
                scale: {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
        }
      />
      <div className="hero-copy z-10 max-w-3xl">
        <div className="fade-in-up mb-7 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface px-4 py-2 text-sm font-bold text-accent-strong shadow-sm">
          <span className="flex size-2 rounded-full bg-accent" />
          Made for everyday questions across Bharat
        </div>
        <h1 className="fade-in-up delay-100 max-w-4xl text-balance text-5xl font-black leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
          Ask clearly. Learn faster. Build with confidence.
        </h1>
        <p className="fade-in-up delay-200 mt-6 max-w-2xl text-pretty text-lg font-medium leading-8 text-muted sm:text-xl">
          AI Guruji turns questions into useful drafts, explanations, plans,
          and decisions. Type what you need, get a direct answer, refine from
          there.
        </p>
        <div className="fade-in-up delay-300 mt-9 flex flex-col gap-3 sm:flex-row">
          <MotionLink
            className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-4 text-sm font-bold text-white shadow-sm hover:bg-navy-deep focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
            href="#start"
          >
            Start a conversation
          </MotionLink>
          <MotionLink
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-7 py-4 text-sm font-bold text-foreground hover:border-accent hover:text-accent-strong focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
            href="#capabilities"
          >
            See what it can do
          </MotionLink>
        </div>
        <div className="fade-in-up delay-400 mt-10 flex flex-wrap gap-3 text-sm font-bold text-muted">
          <span className="rounded-full border border-border bg-surface px-4 py-2">
            Hindi and English friendly
          </span>
          <span className="rounded-full border border-border bg-surface px-4 py-2">
            Built for study, work, and decisions
          </span>
        </div>
      </div>
      <ChatStage />
    </section>
  );
}

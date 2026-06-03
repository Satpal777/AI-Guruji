"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export function BharatBackdrop() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.svg
        animate={reduceMotion ? undefined : { rotate: 360 }}
        className="absolute -right-24 top-16 h-[34rem] w-[34rem] text-accent opacity-20"
        fill="none"
        style={{ transformOrigin: "50% 50%" }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 96, ease: "linear", repeat: Infinity }
        }
        viewBox="0 0 560 560"
      >
        <motion.g
          animate={reduceMotion ? undefined : { opacity: [0.78, 1, 0.78], scale: [0.99, 1.01, 0.99] }}
          style={{ transformOrigin: "280px 280px" }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 8, ease: "easeInOut", repeat: Infinity }
          }
        >
          <circle cx="280" cy="280" r="216" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="280" cy="280" r="154" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M280 64v432M64 280h432M127 127l306 306M433 127 127 433"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          {Array.from({ length: 24 }).map((_, index) => {
            const angle = (index * Math.PI) / 12;
            const x1 = 280 + Math.cos(angle) * 172;
            const y1 = 280 + Math.sin(angle) * 172;
            const x2 = 280 + Math.cos(angle) * 216;
            const y2 = 280 + Math.sin(angle) * 216;

            return (
              <path
                d={`M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`}
                key={index}
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            );
          })}
        </motion.g>
      </motion.svg>
      <svg
        className="absolute -left-40 top-[42rem] h-[30rem] w-[30rem] text-primary opacity-[0.18]"
        fill="none"
        viewBox="0 0 480 480"
      >
        <path
          d="M60 250c80-128 280-128 360 0M92 250c64-82 232-82 296 0M124 250c52-42 180-42 232 0"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <path
          d="M132 304h216M156 348h168M204 392h72"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <div className="absolute left-8 top-36 hidden rotate-[-8deg] gap-4 text-6xl font-black text-navy/[0.035] lg:grid">
        <span className="devanagari-text">{"\u091c\u094d\u091e\u093e\u0928"}</span>
        <span className="devanagari-text">{"\u0928\u093f\u0930\u094d\u092e\u093e\u0923"}</span>
        <span className="devanagari-text">{"\u0938\u0939\u092f\u094b\u0917"}</span>
      </div>
    </div>
  );
}

export function CulturalPanel() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
      <svg
        aria-hidden="true"
        className="absolute -right-10 -top-10 size-48 text-white/10"
        fill="none"
        viewBox="0 0 200 200"
      >
        <path
          d="M100 18 118 77 180 77 130 113 149 172 100 136 51 172 70 113 20 77 82 77 100 18Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="4"
        />
        <circle cx="100" cy="100" r="28" stroke="currentColor" strokeWidth="4" />
      </svg>
      <p className="devanagari-text relative text-2xl font-bold leading-snug">
        {"\u0938\u0935\u093e\u0932 \u0938\u0947 \u0938\u092e\u093e\u0927\u093e\u0928 \u0924\u0915"}
      </p>
      <p className="relative mt-3 text-sm font-medium leading-6 text-white/75">
        From question to answer, from draft to decision, from learning to doing.
      </p>
    </div>
  );
}

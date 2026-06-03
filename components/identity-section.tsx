"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Transition, Variants } from "motion/react";
import { CodeMandala, JaliWindow, LearningArc } from "./line-drawings";

const identityItems = [
  {
    word: "\u0939\u093f\u0902\u0926\u0940",
    title: "Ask in Hindi or English",
    copy: "Explain, rewrite, translate, and continue the same task in the language that fits your work.",
    visual: <JaliWindow />,
  },
  {
    word: "\u091c\u094d\u091e\u093e\u0928",
    title: "Study with context",
    copy: "Get simpler explanations, examples, revision notes, and follow-up answers for difficult topics.",
    visual: <LearningArc />,
  },
  {
    word: "\u0928\u093f\u0930\u094d\u092e\u093e\u0923",
    title: "Turn ideas into plans",
    copy: "Shape project roadmaps, compare options, draft updates, and prepare the next practical step.",
    visual: <CodeMandala />,
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.68,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const hoverTransition: Transition = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1],
};

export default function IdentitySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">
      <motion.div
        className="culture-ribbon grid overflow-hidden rounded-3xl border border-border md:grid-cols-3"
        initial={reduceMotion ? undefined : "hidden"}
        variants={reduceMotion ? undefined : containerVariants}
        viewport={{ once: true, amount: 0.35 }}
        whileInView={reduceMotion ? undefined : "visible"}
      >
        {identityItems.map((item) => (
          <motion.article
            className="relative min-h-72 border-b border-border p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
            key={item.title}
            transition={hoverTransition}
            variants={reduceMotion ? undefined : cardVariants}
            whileHover={reduceMotion ? undefined : { y: -4 }}
          >
            <div className="mb-8 flex items-start justify-between gap-5">
              <p className="devanagari-text text-3xl font-bold text-navy">
                {item.word}
              </p>
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { rotate: [0, 2.5, -1.5, 0], y: [0, -4, 0] }
                }
                className="w-24 shrink-0 text-accent opacity-80"
                transition={
                  reduceMotion
                    ? undefined
                    : {
                        duration: 7,
                        ease: "easeInOut",
                        repeat: Infinity,
                      }
                }
              >
                {item.visual}
              </motion.div>
            </div>
            <h2 className="text-xl font-extrabold leading-tight text-foreground">
              {item.title}
            </h2>
            <p className="mt-3 text-sm font-medium leading-7 text-muted">
              {item.copy}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import type { HTMLMotionProps, Transition } from "motion/react";

const pressTransition: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.7,
};

function cx(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function useButtonMotion(disabled?: boolean) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion || disabled) {
    return {
      whileHover: undefined,
      whileTap: undefined,
      transition: { duration: 0 },
    };
  }

  return {
    whileHover: { y: -2, scale: 1.015 },
    whileTap: { y: 0, scale: 0.975 },
    transition: pressTransition,
  };
}

type MotionButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
};

export function MotionButton({
  children,
  className,
  disabled,
  ...props
}: MotionButtonProps) {
  const motionProps = useButtonMotion(disabled);

  return (
    <motion.button
      className={cx("motion-button", className)}
      disabled={disabled}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
}

const MotionNextLink = motion.create(Link);

type MotionLinkProps = ComponentProps<typeof Link> &
  Omit<HTMLMotionProps<"a">, "href"> & {
    children: ReactNode;
  };

export function MotionLink({ children, className, ...props }: MotionLinkProps) {
  const motionProps = useButtonMotion();

  return (
    <MotionNextLink
      className={cx("motion-button", className)}
      {...motionProps}
      {...props}
    >
      {children}
    </MotionNextLink>
  );
}

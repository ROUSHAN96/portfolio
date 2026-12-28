"use client";
import React from "react";
import { motion } from "motion/react";

const EASE = [0.21, 0.47, 0.32, 0.98];

/** Fades and slides its children into view once, when scrolled to. */
export const Reveal = ({ children, delay = 0, y = 24, className, as = "div", ...rest }) => {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
};

/** Standard page section with consistent spacing and anchor offset. */
export const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`scroll-mt-20 py-20 sm:py-24 ${className}`}>
    <div className="container-page">{children}</div>
  </section>
);

export const SectionHeading = ({ eyebrow, title, description, align = "center" }) => (
  <Reveal className={`mb-12 sm:mb-14 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
    <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] text-accent uppercase">
      <span className="h-px w-6 bg-accent" aria-hidden="true" />
      {eyebrow}
    </p>
    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-tight">
      {title}
    </h2>
    {description && <p className="mt-4 text-base text-muted sm:text-lg">{description}</p>}
  </Reveal>
);

export const Tag = ({ children, className = "" }) => (
  <span
    className={`inline-flex items-center rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-muted ${className}`}
  >
    {children}
  </span>
);

/** Primary / secondary pill buttons, rendered as links. */
export const ButtonLink = ({ variant = "primary", className = "", children, external, ...rest }) => {
  const styles =
    variant === "primary"
      ? "bg-foreground text-background hover:bg-accent hover:text-background shadow-lg shadow-black/10"
      : "border border-border bg-surface/70 text-foreground hover:border-accent hover:text-accent backdrop-blur";
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
};

"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Typewriter from "typewriter-effect";
import { ArrowDown, ArrowRight, BriefcaseBusiness, Code, Mail } from "lucide-react";
import { PROFILE, SOCIALS, STATS } from "@/data/portfolio";
import { ButtonLink } from "./ui";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] },
});

const FloatingBadge = ({ icon: Icon, title, subtitle, className, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
    transition={{
      opacity: { delay, duration: 0.5 },
      scale: { delay, duration: 0.5 },
      y: { delay: delay + 0.5, duration: 4, repeat: Infinity, ease: "easeInOut" },
    }}
    className={`card absolute flex items-center gap-3 px-4 py-2.5 shadow-xl ${className}`}
  >
    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
      <Icon size={18} aria-hidden="true" />
    </span>
    <span className="leading-tight">
      <span className="block text-sm font-semibold">{title}</span>
      <span className="block text-xs text-muted">{subtitle}</span>
    </span>
  </motion.div>
);

const Header = () => {
  return (
    <header id="top" className="relative flex min-h-[100svh] flex-col justify-center pt-28 pb-16 md:pb-24">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Text */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <motion.p
              {...fadeUp(0.1)}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm font-medium text-muted backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {PROFILE.badge}
            </motion.p>

            <motion.h1
              {...fadeUp(0.2)}
              className="text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl md:text-6xl xl:text-7xl"
            >
              Hi, I&apos;m <span className="text-gradient">{PROFILE.name}</span>
            </motion.h1>

            <motion.div
              {...fadeUp(0.3)}
              className="mt-4 flex min-h-[2.25rem] justify-center text-xl font-semibold text-muted sm:text-2xl lg:justify-start"
              aria-label={PROFILE.roles.join(", ")}
            >
              <span aria-hidden="true">
                <Typewriter
                  options={{
                    strings: PROFILE.roles,
                    autoStart: true,
                    loop: true,
                    delay: 55,
                    deleteSpeed: 30,
                    pauseFor: 1800,
                  }}
                />
              </span>
            </motion.div>

            <motion.p
              {...fadeUp(0.4)}
              className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg lg:mx-0"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              {...fadeUp(0.5)}
              className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
            >
              <ButtonLink href="#work">
                View My Work <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                <Mail size={16} aria-hidden="true" /> Get In Touch
              </ButtonLink>
            </motion.div>

            <motion.ul
              {...fadeUp(0.6)}
              className="mt-8 flex items-center justify-center gap-3 lg:justify-start"
              aria-label="Social profiles"
            >
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/70 text-muted backdrop-blur transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="order-1 mx-auto w-full max-w-[17rem] sm:max-w-xs lg:order-2 lg:max-w-sm"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-accent/40 to-accent-2/40 blur-3xl"
              />
              <div className="relative aspect-square rounded-full bg-gradient-to-tr from-accent via-accent-2 to-accent p-1.5 shadow-2xl">
                <div className="h-full w-full overflow-hidden rounded-full bg-background p-1.5">
                  <Image
                    src={PROFILE.photo}
                    alt={`Portrait of ${PROFILE.name}`}
                    width={512}
                    height={512}
                    priority
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>
              <FloatingBadge
                icon={BriefcaseBusiness}
                title="SWE Intern"
                subtitle="Accenture"
                delay={0.8}
                className="-left-6 top-6 hidden sm:flex lg:-left-12"
              />
              <FloatingBadge
                icon={Code}
                title="1000+ Solved"
                subtitle="on LeetCode"
                delay={1}
                className="-right-4 bottom-8 hidden sm:flex lg:-right-10"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.dl {...fadeUp(0.7)} className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:mt-20">
          {STATS.map(({ value, label }) => (
            <div key={label} className="card flex flex-col-reverse px-5 py-5 text-center sm:py-6">
              <dt className="mt-1 text-xs text-muted sm:text-sm">{label}</dt>
              <dd className="text-gradient text-2xl font-bold sm:text-3xl">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-accent md:block"
      >
        <motion.span
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-current pt-1.5"
          aria-hidden="true"
        >
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown size={12} />
          </motion.span>
        </motion.span>
      </a>
    </header>
  );
};

export default Header;

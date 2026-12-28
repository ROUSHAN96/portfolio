"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

const Services = () => {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="What I Do"
        title="Services I Offer"
        description="From full-stack platforms to machine learning models, here is how I can help bring your ideas to life."
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ icon: Icon, title, description }, index) => (
          <Reveal
            as="li"
            key={title}
            delay={index * 0.08}
            className="card card-hover group relative flex flex-col overflow-hidden p-7"
          >
            <span
              aria-hidden="true"
              className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition duration-500 group-hover:bg-accent/25"
            />
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-white shadow-lg">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold leading-snug">{title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
            >
              Let&apos;s talk
              <ArrowRight size={16} aria-hidden="true" className="transition group-hover:translate-x-1" />
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
};

export default Services;

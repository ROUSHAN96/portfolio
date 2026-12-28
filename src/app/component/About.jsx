"use client";
import React from "react";
import { MapPin } from "lucide-react";
import { ABOUT, PROFILE } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

const About = () => {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About Me" title="Building software that scales and feels effortless" />

      <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <p className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-foreground">
            <MapPin size={16} className="text-accent" aria-hidden="true" />
            {PROFILE.location}
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {ABOUT.highlights.map(({ icon: Icon, title, description }, index) => (
            <Reveal as="li" key={title} delay={index * 0.08} className="card card-hover p-6">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default About;

"use client";
import React from "react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

const Skills = () => {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="My Toolbox"
        title="Skills & Technologies"
        description="The languages, frameworks and tools I use to design, build and ship software, from web platforms to deep learning models."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map(({ title, skills }, index) => (
          <Reveal key={title} delay={(index % 3) * 0.08} className="card card-hover p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold">{title}</h3>
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                {skills.length}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {skills.map(({ name, icon: Icon, color }) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-lg border border-border bg-surface-muted/70 px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent/50"
                >
                  <Icon
                    aria-hidden="true"
                    style={color ? { color } : undefined}
                    className="shrink-0 text-base"
                  />
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Skills;

"use client";
import React from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { ACHIEVEMENTS, TIMELINE, TIMELINE_ICONS } from "@/data/portfolio";
import { Reveal, Section, SectionHeading, Tag } from "./ui";

const Experience = () => {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="My Journey"
        title="Experience & Education"
        description="Where I have worked and studied, and what I have achieved along the way."
      />

      <ol className="relative mx-auto max-w-4xl">
        {/* Vertical line */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-accent via-accent-2 to-transparent sm:left-6"
        />
        {TIMELINE.map(({ type, role, organization, team, period, summary, highlights, tags }, index) => {
          const Icon = TIMELINE_ICONS[type];
          return (
            <Reveal
              as="li"
              key={`${organization}-${role}`}
              delay={index * 0.1}
              className="relative mb-8 pl-14 last:mb-0 sm:pl-20"
            >
              <span
                aria-hidden="true"
                className="absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-md ring-4 ring-background sm:h-12 sm:w-12"
              >
                <Icon size={20} />
              </span>

              <article className="card card-hover p-6 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                      {type === "work" ? "Experience" : "Education"}
                    </p>
                    <h3 className="mt-1 text-xl font-bold sm:text-2xl">{role}</h3>
                    <p className="mt-1 font-medium text-foreground/80">
                      {organization}
                      {team && <span className="text-muted"> · {team}</span>}
                    </p>
                  </div>
                  {period && (
                    <span className="inline-flex w-max shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                      <CalendarDays size={14} aria-hidden="true" />
                      {period}
                    </span>
                  )}
                </div>

                {summary && <p className="mt-5 font-medium">{summary}</p>}

                {highlights?.length > 0 && (
                  <ul className="mt-3 space-y-2.5">
                    {highlights.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {tags?.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2" aria-label="Skills used">
                    {tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          );
        })}
      </ol>

      <Reveal className="mt-20 mb-8 text-center">
        <h3 className="text-2xl font-bold sm:text-3xl">Achievements &amp; Certifications</h3>
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map(({ icon: Icon, title, description, href }, index) => {
          const content = (
            <>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-white shadow-md">
                  <Icon size={20} aria-hidden="true" />
                </span>
                {href && (
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                )}
              </div>
              <h4 className="font-semibold leading-snug">{title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
            </>
          );
          return (
            <Reveal as="li" key={title} delay={index * 0.08}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group block h-full p-6"
                >
                  {content}
                </a>
              ) : (
                <div className="card card-hover h-full p-6">{content}</div>
              )}
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
};

export default Experience;

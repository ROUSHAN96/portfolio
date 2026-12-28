"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { GITHUB_REPOS_URL, PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";
import { ButtonLink, Reveal, Section, SectionHeading, Tag } from "./ui";

const ProjectCover = ({ title, image, icon: Icon, gradient }) => (
  <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
    {image ? (
      <>
        {/* Blurred fill behind, full image on top, so square artwork is never cropped. */}
        <Image src={image} alt="" fill aria-hidden="true" sizes="10vw" className="scale-125 object-cover blur-2xl" />
        <Image
          src={image}
          alt={`${title} preview`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain transition duration-700 group-hover:scale-105"
        />
      </>
    ) : (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient} transition duration-700 group-hover:scale-105`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:28px_28px]"
        />
        <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 text-white shadow-2xl ring-1 ring-white/30 backdrop-blur">
          <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>
    )}
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
  </div>
);

const ProjectCard = ({ project }) => {
  const { title, category, date, description, tech, live, source, featured } = project;
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative">
        <ProjectCover {...project} />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full bg-black/55 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur">
            {category}
          </span>
          {featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-semibold text-amber-950">
              <Star size={12} fill="currentColor" aria-hidden="true" /> Featured
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-snug font-bold">{title}</h3>
          {date && <span className="shrink-0 pt-0.5 text-xs font-medium text-muted">{date}</span>}
        </div>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {tech.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-5">
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: live demo (opens in a new tab)`}
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:bg-accent"
          >
            Live Demo <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          {source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title}: source code on GitHub (opens in a new tab)`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              <SiGithub size={14} aria-hidden="true" /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Work = () => {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  const counts = useMemo(
    () =>
      Object.fromEntries(
        PROJECT_CATEGORIES.map((c) => [
          c,
          c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length,
        ]),
      ),
    [],
  );

  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Portfolio"
        title="Featured Projects"
        description="A selection of things I've built, from production platforms used by thousands to machine learning models and algorithm visualizers."
      />

      <Reveal className="mb-10 flex justify-center">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-surface/70 p-1 backdrop-blur [scrollbar-width:none]"
        >
          {PROJECT_CATEGORIES.filter((c) => counts[c] > 0).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                filter === category ? "text-background" : "text-muted hover:text-foreground"
              }`}
            >
              {filter === category && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">
                {category} <span className="opacity-60">({counts[category]})</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Reveal className="mt-14 flex justify-center">
        <ButtonLink href={GITHUB_REPOS_URL} external variant="secondary">
          <SiGithub size={16} aria-hidden="true" /> More on GitHub <ArrowRight size={16} aria-hidden="true" />
        </ButtonLink>
      </Reveal>
    </Section>
  );
};

export default Work;

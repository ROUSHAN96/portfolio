"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faLanguage,
  faUserGraduate,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";

const HIGHLIGHTS = [
  {
    icon: faUserGraduate,
    title: "Education",
    description: "National Institute of Technology, Arunachal Pradesh",
  },
  {
    icon: faCode,
    title: "Projects",
    description: "Algorithm visualizers, ML models and full-stack web apps",
    href: "#work",
  },
  {
    icon: faLanguage,
    title: "Languages",
    description: "Fluent in English and Hindi",
  },
];

const TECH_STACK = [
  { name: "C", file: "c.png" },
  { name: "C++", file: "cpp.png" },
  { name: "Java", file: "java.png" },
  { name: "Python", file: "python.png" },
  { name: "HTML5", file: "html.png" },
  { name: "CSS3", file: "css.png" },
  { name: "JavaScript", file: "javascript.png" },
  { name: "TypeScript", file: "typescript.png" },
  { name: "React", file: "reactjs.png" },
  { name: "Redux", file: "redux.png" },
  { name: "Next.js", file: "nextjs.png" },
  { name: "Tailwind CSS", file: "tailwindcss.png" },
  { name: "Node.js", file: "nodejs.png" },
  { name: "Express", file: "express.png" },
  { name: "MySQL", file: "mysql.png" },
  { name: "MongoDB", file: "mongodb.png" },
  { name: "Git", file: "git.png" },
  { name: "GitHub", file: "github.png" },
];

const cardClass =
  "block h-full rounded-xl border-[0.5px] border-gray-400 bg-gray-300/90 p-6 duration-500 hover:-translate-y-1 hover:bg-teal-500 hover:shadow-lg hover:shadow-black";

const About = () => {
  return (
    <section id="about" className="w-full scroll-mt-20 px-[8%] py-10 sm:px-[12%]">
      <SectionHeading eyebrow="Introduction" title="About Me" />

      <div className="my-10 flex w-full flex-col items-center gap-12 lg:flex-row lg:gap-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[20rem] sm:max-w-[30rem]"
        >
          <Image
            src="/assets/hero.jpeg"
            alt="Roushan Raj"
            width={512}
            height={512}
            className="h-auto w-full rounded-3xl object-cover shadow-xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-1"
        >
          <p className="mb-10 max-w-2xl">
            Hello! I&apos;m Roushan Raj, a full-stack web developer based in
            India. I enjoy turning ideas into clean, responsive and accessible
            web applications, and I care about the details that make an
            experience feel effortless. Alongside web development I work on
            machine learning and deep learning projects. When I&apos;m not
            coding, you&apos;ll find me exploring new technologies, reading about
            design trends, or enjoying a good cup of tea.
          </p>

          <ul className="grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon, title, description, href }) => {
              const content = (
                <>
                  <FontAwesomeIcon icon={icon} className="text-xl" aria-hidden="true" />
                  <h3 className="my-4 font-semibold text-gray-800">{title}</h3>
                  <p className="text-sm leading-6 text-gray-700">{description}</p>
                </>
              );
              return (
                <motion.li key={title} whileHover={{ scale: 1.05 }}>
                  {href ? (
                    <a href={href} className={cardClass}>
                      {content}
                    </a>
                  ) : (
                    <div className={cardClass}>{content}</div>
                  )}
                </motion.li>
              );
            })}
          </ul>

          <h3 className="mt-10 mb-4 font-semibold text-gray-800">
            Languages &amp; Tools
          </h3>
          <ul className="flex flex-wrap items-center gap-3 sm:gap-5">
            {TECH_STACK.map(({ name, file }) => (
              <motion.li
                key={name}
                whileHover={{ scale: 1.1 }}
                title={name}
                className="flex aspect-square w-12 items-center justify-center rounded-lg border border-gray-400 bg-white/40 duration-500 hover:-translate-y-1 sm:w-14"
              >
                <Image
                  src={`/assets/${file}`}
                  alt={name}
                  width={28}
                  height={28}
                  className="h-6 w-6 object-contain sm:h-7 sm:w-7"
                />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

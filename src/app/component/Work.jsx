"use client";
import React from "react";
import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";

const GITHUB_URL = "https://github.com/ROUSHAN96?tab=repositories";

const PROJECTS = [
  {
    title: "Sorting Visualizer",
    description: "Step-by-step visualizations of classic sorting algorithms.",
    image: "/assets/sorting.jpeg",
    href: "https://roushan96.github.io/SORTING-VISUALIZER/",
  },
  {
    title: "Shortest Path Finder",
    description: "Visualizes the shortest route between points on a grid.",
    image: "/assets/path.jpeg",
    href: "https://roushan96.github.io/SHORTEST-PATH-FINDER/",
  },
  {
    title: "Stock Market Predictor",
    description: "Forecasts stock prices using machine learning models.",
    image: "/assets/stock.jpeg",
    href: "https://github.com/ROUSHAN96/Stock-Market-Forecasting-",
  },
];

const Work = () => {
  return (
    <section id="work" className="w-full scroll-mt-20 px-[8%] py-10 sm:px-[12%]">
      <SectionHeading eyebrow="My Portfolio" title="My Latest Projects">
        Here are some of my recent projects. Each one reflects my focus on
        building fast, user-friendly and visually appealing applications. Have a
        question or want to collaborate? Feel free to reach out!
      </SectionHeading>

      <motion.ul
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="my-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {PROJECTS.map(({ title, description, image, href }) => (
          <motion.li
            key={title}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} (opens in a new tab)`}
              style={{ backgroundImage: `url(${image})` }}
              className="group relative block aspect-square rounded-lg bg-cover bg-center bg-no-repeat shadow-md"
            >
              <div className="absolute bottom-5 left-1/2 flex w-10/12 -translate-x-1/2 items-center justify-between gap-3 rounded-md bg-white px-5 py-3 duration-500 group-hover:bottom-7">
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm leading-5 text-gray-700">{description}</p>
                </div>
                <div className="flex aspect-square w-9 shrink-0 items-center justify-center rounded-full border border-black shadow-[2px_2px_0_#000] transition group-hover:bg-lime-300">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                </div>
              </div>
            </a>
          </motion.li>
        ))}
      </motion.ul>

      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto my-20 flex w-max items-center justify-center gap-2 rounded-full border-[0.5px] border-gray-700 bg-green-300 px-10 py-3 text-gray-800 duration-500 hover:bg-teal-100"
      >
        See more on GitHub <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
      </motion.a>
    </section>
  );
};

export default Work;

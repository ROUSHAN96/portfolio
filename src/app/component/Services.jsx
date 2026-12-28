"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";

const SERVICES = [
  {
    title: "Web Development",
    image: "/assets/web.jpeg",
    description:
      "Responsive front ends and robust back ends built with React, Next.js, Node.js, Express and MongoDB.",
  },
  {
    title: "Machine Learning",
    image: "/assets/machine.jpeg",
    description:
      "Effective, efficient models using ANNs, CNNs, RNNs, SOMs, RBMs and autoencoders.",
  },
  {
    title: "Deep Learning",
    image: "/assets/deep.jpeg",
    description:
      "Neural network design and training, including natural language processing (NLP).",
  },
  {
    title: "Artificial Intelligence",
    image: "/assets/ai.jpeg",
    description:
      "Intelligent agents built on Q-learning, including deep Q-learning with ANNs, CNNs and RNNs.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="w-full scroll-mt-20 px-4 py-10 sm:px-8 md:px-[12%]"
    >
      <SectionHeading eyebrow="What I Offer" title="My Services">
        I design and build modern, responsive and accessible web applications,
        and I apply machine learning to solve real-world problems. Here are some
        of the services I offer.
      </SectionHeading>

      <motion.ul
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="my-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SERVICES.map(({ title, image, description }) => (
          <motion.li
            key={title}
            whileHover={{ scale: 1.05 }}
            className="flex flex-col rounded-xl border border-gray-400 bg-pink-200/90 px-8 py-12 duration-500 hover:-translate-y-1 hover:bg-blue-100 hover:shadow-lg hover:shadow-black"
          >
            <Image
              src={image}
              alt=""
              height={40}
              width={40}
              className="h-10 w-10 rounded-md object-cover"
            />
            <h3 className="my-4 text-lg font-semibold text-gray-800">{title}</h3>
            <p className="flex-1 text-sm leading-6 text-gray-700">{description}</p>
            <a
              href="#contact"
              className="mt-5 flex items-center gap-2 text-sm hover:text-red-600"
            >
              Let&apos;s talk <FontAwesomeIcon icon={faArrowRightLong} aria-hidden="true" />
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
};

export default Services;

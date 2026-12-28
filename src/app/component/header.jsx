"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileArrowDown,
  faHandsPraying,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import Typewriter from "typewriter-effect";

const RESUME_URL =
  "https://drive.google.com/file/d/1mA2VDxwg3BeFuKQpS4dTX07yL3dyHP19/view?usp=drive_link";

const Header = () => {
  return (
    <header
      id="top"
      className="mx-auto flex min-h-screen w-11/12 max-w-3xl flex-col items-center justify-center gap-4 pt-24 text-center"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-5"
      >
        <Image
          src="/assets/hero.jpeg"
          alt="Portrait of Roushan Raj"
          width={240}
          height={240}
          priority
          className="aspect-square w-48 rounded-full object-cover shadow-xl ring-4 ring-white/70 sm:w-60"
        />
      </motion.div>

      <motion.h3
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mb-3 flex min-h-8 items-end gap-2 text-xl md:text-2xl"
      >
        <Typewriter
          options={{
            strings: ["Hi! I'm Roushan Raj"],
            autoStart: true,
            loop: true,
          }}
        />
        <FontAwesomeIcon icon={faHandsPraying} aria-hidden="true" />
      </motion.h3>

      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-3xl font-semibold sm:text-6xl lg:text-[66px] lg:leading-tight"
      >
        Full-Stack Web Developer based in India
      </motion.h1>

      <motion.p
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mx-auto max-w-2xl"
      >
        I build fast, responsive and accessible web applications end to end,
        from polished interfaces in React, Next.js and Tailwind CSS to reliable
        back ends with Node.js, Express and MongoDB.
      </motion.p>

      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          href="#contact"
          className="flex items-center gap-2 rounded-full border border-white bg-black px-10 py-3 text-white duration-500 hover:bg-green-600"
        >
          Contact Me
          <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
        </motion.a>
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-black bg-white px-10 py-3 duration-500 hover:bg-yellow-100"
        >
          My Resume
          <FontAwesomeIcon icon={faFileArrowDown} aria-hidden="true" />
        </motion.a>
      </div>
    </header>
  );
};

export default Header;

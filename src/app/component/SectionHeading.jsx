"use client";
import React from "react";
import { motion } from "motion/react";

const SectionHeading = ({ eyebrow, title, children }) => (
  <>
    <motion.p
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mb-2 text-center text-lg"
    >
      {eyebrow}
    </motion.p>
    <motion.h2
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="text-center text-4xl font-semibold sm:text-5xl"
    >
      {title}
    </motion.h2>
    {children && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mx-auto mt-5 mb-12 max-w-2xl text-center"
      >
        {children}
      </motion.p>
    )}
  </>
);

export default SectionHeading;

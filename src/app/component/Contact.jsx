"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";

// Web3Forms access keys are designed to be public (they only allow sending to the owner's inbox).
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "554bb72f-56fa-4b59-8fe9-9d912e21908e";

const inputClass =
  "w-full rounded-md border-[0.5px] border-gray-400 bg-white p-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/40";

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setMessage("Sending…");

    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New message from your portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setMessage("Thanks! Your message has been sent. I'll get back to you soon.");
        form.reset();
      } else {
        throw new Error(data.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus("error");
      setMessage(
        `Sorry, your message could not be sent (${error.message}). Please try again or email me directly.`
      );
    }
  };

  const isSending = status === "sending";

  return (
    <section id="contact" className="w-full scroll-mt-20 px-[8%] py-10 sm:px-[12%]">
      <SectionHeading eyebrow="Connect With Me" title="Get In Touch">
        I&apos;d love to hear from you! Whether you have a question, a project in
        mind, or just want to say hello, feel free to reach out.
      </SectionHeading>

      <motion.form
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        onSubmit={onSubmit}
        className="mx-auto max-w-2xl"
      >
        {/* Honeypot field to filter out spam bots */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="mt-10 mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              required
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>
        </div>

        <label htmlFor="contact-message" className="sr-only">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Enter your message"
          required
          className={`${inputClass} mb-6 p-4`}
        />

        <motion.button
          whileHover={isSending ? undefined : { scale: 1.05 }}
          transition={{ duration: 0.3 }}
          type="submit"
          disabled={isSending}
          className="mx-auto flex w-max items-center justify-between gap-2 rounded-full bg-black/80 px-8 py-3 text-white duration-500 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? "Sending" : "Submit Now"}
          <FontAwesomeIcon
            icon={isSending ? faSpinner : faPaperPlane}
            spin={isSending}
            aria-hidden="true"
          />
        </motion.button>

        <p
          role="status"
          aria-live="polite"
          className={`mt-4 text-center ${
            status === "error"
              ? "text-red-700"
              : status === "success"
                ? "text-green-800"
                : ""
          }`}
        >
          {message}
        </p>
      </motion.form>
    </section>
  );
};

export default Contact;

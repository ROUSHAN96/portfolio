import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faEnvelope } from "@fortawesome/free-solid-svg-icons";

const EMAIL = "rajroushan100@gmail.com";

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/ROUSHAN96" },
  { label: "LeetCode", href: "https://leetcode.com/u/ROUSHAN_RAJ_17/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/roushan-raj-8315a62b8/" },
  { label: "X (Twitter)", href: "https://x.com/ROUSHAN_RAJ_17" },
];

const Footer = () => {
  return (
    <footer className="mt-20">
      <div className="text-center">
        <p className="flex items-center justify-center gap-2 text-xl font-semibold">
          <FontAwesomeIcon icon={faCode} className="text-teal-700" aria-hidden="true" />
          Roushan Raj
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mx-auto mt-2 flex w-max items-center gap-2 hover:text-red-600"
        >
          <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
          {EMAIL}
        </a>
      </div>
      <div className="mx-[10%] mt-12 items-center justify-between border-t border-gray-400 py-6 text-center sm:flex">
        <p>&copy; {new Date().getFullYear()} Roushan Raj. All rights reserved.</p>
        <ul className="mt-4 flex flex-wrap items-center justify-center gap-6 sm:mt-0 sm:gap-10">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-600"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;

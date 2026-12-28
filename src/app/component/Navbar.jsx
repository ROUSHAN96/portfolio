"use client";
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBriefcase,
  faCode,
  faComment,
  faHouse,
  faPhone,
  faUser,
  faWebAwesome,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const NAV_LINKS = [
  { href: "#top", label: "Home", icon: faHouse },
  { href: "#about", label: "About Me", icon: faUser },
  { href: "#services", label: "Services", icon: faBriefcase },
  { href: "#work", label: "My Work", icon: faWebAwesome },
  { href: "#contact", label: "Contact Me", icon: faPhone },
];

const LINKEDIN_URL = "https://www.linkedin.com/in/roushan-raj-8315a62b8/";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 z-50 flex w-full items-center justify-between px-5 py-3 transition-colors duration-300 lg:px-20 xl:px-[8%] ${
        isScrolled ? "bg-white/60 shadow-lg backdrop-blur-sm" : ""
      }`}
    >
      <a
        href="#top"
        aria-label="Roushan Raj, back to top"
        className="flex items-center gap-2 text-lg font-semibold tracking-wide"
      >
        <FontAwesomeIcon icon={faCode} className="text-teal-700" />
        <span>Roushan Raj</span>
      </a>

      <ul
        className={`hidden items-center gap-6 rounded-full px-12 py-3 md:flex lg:gap-8 ${
          isScrolled ? "" : "bg-white/50 shadow-sm"
        }`}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className="relative font-serif after:block after:h-[2px] after:w-0 after:bg-blue-800 after:transition-all after:duration-300 after:content-[''] hover:text-red-600 hover:after:w-full"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-4 hidden items-center gap-3 rounded-full border border-gray-500 px-10 py-2.5 font-serif duration-500 hover:bg-teal-50 lg:flex"
        >
          Let&apos;s Connect
          <FontAwesomeIcon icon={faComment} />
        </a>
        <button
          type="button"
          className="ml-3 block md:hidden"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <FontAwesomeIcon icon={faBars} className="text-xl" />
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      <div
        id="mobile-menu"
        className={`fixed top-0 right-0 bottom-0 z-50 h-screen w-64 bg-teal-100 px-10 py-20 shadow-xl transition-transform duration-500 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <button
          type="button"
          className="absolute top-6 right-6"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <FontAwesomeIcon icon={faXmark} className="text-xl" />
        </button>
        <ul className="flex flex-col gap-4">
          {NAV_LINKS.map(({ href, label, icon }) => (
            <li key={href}>
              <a
                href={href}
                onClick={closeMenu}
                className="flex items-center gap-3 font-serif uppercase"
              >
                <FontAwesomeIcon icon={icon} className="w-4" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

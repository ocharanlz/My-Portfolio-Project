import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/images/profile.jpg";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-violet-200/80 bg-white/90 px-4 py-2.5 shadow-card backdrop-blur-md">
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <img
            src={profileImg}
            alt={personalInfo.name}
            className="h-9 w-9 rounded-xl border border-violet-300 object-cover object-center shadow-sm transition group-hover:border-violet-500"
          />
          <div className="leading-tight">
            <p className="font-display text-sm font-bold text-black">
              {personalInfo.firstName} Orgasa
            </p>
            <p className="text-[11px] font-medium text-zinc-600">
              Web Dev &amp; UI Design
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-xl px-3 py-1.5 text-sm font-medium transition ${
                  isActive ? "text-black" : "text-zinc-700 hover:text-black"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-violet-100 border border-violet-200"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-violet-300 bg-violet-100/80 px-4 py-1.5 text-xs font-bold text-black shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-200 sm:inline-flex"
          >
            <FiDownload className="h-3.5 w-3.5 text-violet-700" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-black lg:hidden"
          >
            {mobileOpen ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-violet-200 bg-white p-4 shadow-soft lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm font-medium ${
                    activeSection === link.id
                      ? "bg-violet-100 text-black font-semibold"
                      : "text-zinc-800 hover:bg-violet-50"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <FiDownload className="h-4 w-4" />
                View Printable Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

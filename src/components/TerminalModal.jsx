import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiTerminal } from "react-icons/fi";
import {
  personalInfo,
  skillCategories,
  projects,
  education,
  certifications,
} from "../data/portfolioData";

export default function TerminalModal({ isOpen, onClose }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      text: `Welcome to ${personalInfo.name}'s Interactive Portfolio CLI. Type "help" to see commands.`,
    },
  ]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let output = "";
    switch (cmd) {
      case "help":
        output =
          "Available commands: about, skills, projects, education, certs, contact, resume, clear";
        break;
      case "about":
        output = `${personalInfo.name} — ${personalInfo.role} (${personalInfo.program} at ${personalInfo.school}).`;
        break;
      case "skills":
        output = skillCategories
          .map((c) => `${c.title}: ${c.items.map((i) => i.name).join(", ")}`)
          .join("\n");
        break;
      case "projects":
        output = projects
          .map((p) => `• ${p.title} (${p.tag}) — ${p.subtitle}`)
          .join("\n");
        break;
      case "education":
        output = education
          .map((e) => `• ${e.school} | ${e.degree} (${e.year})`)
          .join("\n");
        break;
      case "certs":
        output = certifications
          .map((c) => `• ${c.name} (${c.date})`)
          .join("\n");
        break;
      case "contact":
        output = `Email: ${personalInfo.email} | Phone: ${personalInfo.phone} | Location: ${personalInfo.location}`;
        break;
      case "resume":
        window.open(personalInfo.resumeUrl, "_blank", "noopener,noreferrer");
        output = "Opening printable ATS resume in a new tab...";
        break;
      default:
        output = `Unknown command "${cmd}". Type "help" for available commands.`;
    }

    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: cmd },
      { type: "out", text: output },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-violet-300 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-violet-200 bg-violet-100/80 px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-black">
                <FiTerminal className="h-4 w-4 text-violet-700" />
                lezil@portfolio:~
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-black hover:bg-violet-200"
                aria-label="Close terminal"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            {/* Output */}
            <div className="h-72 overflow-y-auto bg-lavender-50/40 p-5 font-mono text-xs leading-relaxed text-black">
              {history.map((entry, i) => (
                <div key={i} className="mb-2.5 whitespace-pre-line">
                  {entry.type === "cmd" ? (
                    <span className="font-semibold text-violet-700">
                      $ {entry.text}
                    </span>
                  ) : (
                    <span>{entry.text}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-violet-200 bg-white px-5 py-3"
            >
              <span className="font-mono text-xs font-bold text-violet-700">
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type "help", "skills", "projects", or "contact"...'
                className="w-full bg-transparent font-mono text-xs text-black placeholder:text-zinc-500 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import React from "react";
import { FiDownload, FiSend, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";
import profileImg from "../assets/images/profile.jpg";

export default function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-violet-200 bg-gradient-to-b from-lavender-50 to-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl border border-violet-200 bg-white p-5 shadow-card sm:p-10">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
            <img
              src={profileImg}
              alt={personalInfo.name}
              className="h-28 w-28 shrink-0 rounded-2xl border-2 border-violet-300 object-cover object-center shadow-soft sm:h-32 sm:w-32"
            />
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-bold tracking-tight text-black sm:text-5xl">
                {personalInfo.name}
              </h1>

              <p className="mt-1.5 text-sm font-semibold text-violet-700 sm:mt-2 sm:text-lg">
                {personalInfo.role} &bull; {personalInfo.program}
              </p>

              {/* Plain-text ATS Contact Row */}
              <address className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 not-italic text-xs text-black sm:justify-start sm:gap-x-5 sm:text-sm">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-1.5 break-all hover:text-violet-700"
                >
                  <FiMail className="h-4 w-4 shrink-0 text-violet-700" />
                  {personalInfo.email}
                </a>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-violet-700"
                >
                  <FiPhone className="h-4 w-4 shrink-0 text-violet-700" />
                  {personalInfo.phone}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <FiMapPin className="h-4 w-4 shrink-0 text-violet-700" />
                  {personalInfo.location}
                </span>
              </address>
            </div>
          </div>

          <p className="mt-5 text-justify text-sm leading-relaxed text-black sm:text-base">
            {personalInfo.bio}
          </p>

          <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-violet-700"
            >
              <FiDownload className="h-4 w-4" />
              My Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-violet-300 bg-violet-50/70 px-6 py-2.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-100"
            >
              <FiSend className="h-4 w-4 text-violet-700" />
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

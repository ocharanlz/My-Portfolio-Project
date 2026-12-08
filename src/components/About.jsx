import React from "react";
import { about } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b-2 border-violet-200 pb-2">
          <h2 className="font-display text-xl font-bold uppercase tracking-wider text-violet-800 sm:text-2xl">
            Summary of Skills
          </h2>
        </div>

        <p className="mt-4 text-justify text-sm leading-relaxed text-black sm:text-base">
          {about.summary}
        </p>

        <div className="mt-6 rounded-2xl border border-violet-200 bg-lavender-50 p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-violet-800">
            Core Competencies
          </h3>
          <p className="mt-2 text-justify text-sm text-black">
            {about.softSkills.join(" • ")}
          </p>
        </div>
      </div>
    </section>
  );
}

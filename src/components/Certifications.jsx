import React from "react";
import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section id="certifications" className="bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b-2 border-violet-200 pb-2">
          <h2 className="font-display text-xl font-bold uppercase tracking-wider text-violet-800 sm:text-2xl">
            Certifications and Training
          </h2>
        </div>

        <ul className="mt-6 space-y-4">
          {certifications.map((cert) => (
            <li
              key={cert.id}
              className="rounded-2xl border border-violet-200 bg-lavender-50/70 p-4 sm:p-5"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-base font-bold text-black">
                  {cert.name}
                </h3>
                <span className="text-xs font-semibold text-violet-800">
                  {cert.date}
                </span>
              </div>
              <p className="mt-1.5 text-justify text-sm text-black">{cert.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

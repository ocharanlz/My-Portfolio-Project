import React from "react";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section
      id="education"
      className="border-y border-violet-100 bg-lavender-50 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b-2 border-violet-200 pb-2">
          <h2 className="font-display text-xl font-bold uppercase tracking-wider text-violet-800 sm:text-2xl">
            Educational Background
          </h2>
        </div>

        <div className="mt-6 space-y-5">
          {education.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-violet-200 bg-white p-4 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-base font-bold text-black sm:text-lg">
                  {item.school}
                </h3>
                <span className="text-xs font-semibold text-violet-800">
                  {item.year}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-black">
                {item.degree}
              </p>
              <p className="text-xs text-zinc-700">{item.location}</p>
              <p className="mt-3 text-justify text-sm text-black">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

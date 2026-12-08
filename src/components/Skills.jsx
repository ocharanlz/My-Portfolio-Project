import React from "react";
import { skillCategories } from "../data/portfolioData";

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-violet-100 bg-lavender-50 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b-2 border-violet-200 pb-2">
          <h2 className="font-display text-xl font-bold uppercase tracking-wider text-violet-800 sm:text-2xl">
            Technical Skills
          </h2>
        </div>

        <div className="mt-6 space-y-4">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-violet-200 bg-white p-4 sm:p-5"
            >
              <h3 className="font-display text-base font-bold text-black">
                {category.title}
              </h3>
              <p className="mt-1.5 text-justify text-sm leading-relaxed text-black">
                {category.items.map((item) => item.name).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

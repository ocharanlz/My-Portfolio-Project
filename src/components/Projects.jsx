import React from "react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b-2 border-violet-200 pb-2">
          <h2 className="font-display text-xl font-bold uppercase tracking-wider text-violet-800 sm:text-2xl">
            Works Created / Academic Projects
          </h2>
        </div>

        <div className="mt-6 space-y-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-violet-200 bg-lavender-50/70 p-4 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-base font-bold text-black sm:text-xl">
                  {project.title} — {project.subtitle}
                </h3>
                <span className="text-xs font-semibold text-violet-800">
                  {project.tag}
                </span>
              </div>

              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-justify text-sm leading-relaxed text-black">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <p className="mt-4 text-justify text-xs text-black">
                <strong className="font-semibold text-violet-800">
                  Technologies Used:{" "}
                </strong>
                {project.tech.join(", ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

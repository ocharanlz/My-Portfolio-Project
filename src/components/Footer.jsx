import React from "react";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-violet-200 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-display text-sm font-bold text-black">
            {personalInfo.name}
          </p>
          <p className="text-xs text-zinc-700">
            {personalInfo.role} &bull; {personalInfo.school}
          </p>
        </div>

        <p className="text-xs text-zinc-600">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

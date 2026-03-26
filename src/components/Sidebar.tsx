'use client';

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "overview", label: "OVERVIEW" },
  { id: "question", label: "QUESTION" },
  { id: "core-features", label: "CORE FEATURES" },
  { id: "foundation", label: "FOUNDATION" },
  { id: "organizing-data", label: "ORGANIZING DATA" },
  { id: "pilot-studies", label: "PILOT STUDIES" },
  { id: "finish-line", label: "FINISH LINE" },
  { id: "now", label: "NOW" },
];

export default function Sidebar() {
  const [active, setActive] = useState<string>("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-0% 0px -80% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="pl-6 fixed left-8 top-10 w-[160px]">
      <div className="font-mono text-sm space-y-10">

        {/* NAME */}
        <Link
          href="/"
          className="block text-black hover:text-subtitle transition-colors"
        >
          ASYA TARABAR
        </Link>

        {/* TABLE OF CONTENTS */}
        <div className="flex flex-col">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`transition-colors ${
                active === section.id
                  ? "text-black"
                  : "text-subtitle hover:text-black"
              }`}
            >
              {section.label}
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}
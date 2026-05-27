"use client";

import React from "react";
import { motion } from "framer-motion";

const techStack = [
  { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
];

export default function TechStack() {
  return (
    <section className="bg-[#033885] py-12 md:py-16 overflow-hidden relative">
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-8 md:mb-10 relative z-10">
        <motion.h3
          className="text-center text-xl uppercase tracking-widest text-white/60 font-bold"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Our Technology Stack
        </motion.h3>
      </div>

      <div className="relative flex overflow-hidden w-full z-10">
        <div className="animate-marquee flex items-center gap-12 md:gap-20 py-4 select-none">
          {techStack.concat(techStack).map((tech, idx) => (
            <div
              key={idx}
              className="text-white/80 font-bold text-lg sm:text-2xl uppercase tracking-tighter flex items-center gap-3 sm:gap-4 shrink-0 transition-transform duration-300 hover:scale-125"
            >
              <img
                alt={tech.name}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain bg-white/10 p-1.5 rounded-lg border border-white/10 shadow-sm"
                src={tech.logo}
              />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

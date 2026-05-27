"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface StepItem {
  gif: string;
  png: string;
  title: string;
  desc: string;
}

const steps: StepItem[] = [
  { gif: "/checklist.gif", png: "/checklist.png", title: "Requirement", desc: "In-depth discovery to understand your goals." },
  { gif: "/digital-art.gif", png: "/digital-art.png", title: "Design", desc: "User-focused UX/UI blueprint creation." },
  { gif: "/server.gif", png: "/server.png", title: "Prototype", desc: "Interactive models for feedback and testing." },
  { gif: "/file.gif", png: "/file.png", title: "Development", desc: "Agile coding and quality-assured deployment." },
];

const headingVariants = {
  hidden: { y: -30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: (i: number) => ({
    y: 0, opacity: 1,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Process() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-container">
            Our Seamless Process
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto mt-4 text-xs sm:text-sm leading-relaxed">
            Transparent and efficient development lifecycle designed for project success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative p-[2px] rounded-xl overflow-hidden cursor-pointer group bg-gray-100 hover:shadow-xl transition-all duration-500 h-full flex flex-col z-10"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Animated rotating border beam on hover */}
                <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_30%,#033885_50%,#FE820D_70%,transparent_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-[spin_6s_linear_infinite] z-0" />

                <div className="relative bg-white p-8 rounded-[10px] flex flex-col items-center text-center space-y-4 h-full w-full z-10 transition-colors duration-300">
                  <div className="relative w-24 h-24 mx-auto">
                    <motion.div
                      className="w-full h-full flex items-center justify-center"
                      animate={{ y: isHovered ? -4 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isHovered ? (
                        <img src={step.gif} alt={step.title} className="w-24 h-24 object-contain" />
                      ) : (
                        <img src={step.png} alt={step.title} className="w-24 h-24 object-contain" />
                      )}
                    </motion.div>
                  </div>

                  <h4 className="text-xl font-bold text-primary-container group-hover:text-secondary transition-colors duration-300">
                    {step.title}
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed max-w-[200px] mx-auto">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

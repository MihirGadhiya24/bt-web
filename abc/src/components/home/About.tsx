"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

const slideIn = (direction: "left" | "right", delay = 0) => ({
  hidden: { x: direction === "left" ? -60 : 60, opacity: 0 },
  visible: {
    x: 0, opacity: 1,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const listItemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: (i: number) => ({
    x: 0, opacity: 1,
    transition: { duration: 0.5, delay: 0.3 + i * 0.15, ease: "easeOut" },
  }),
};

const badgeVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.85 },
  visible: {
    y: 0, opacity: 1, scale: 1,
    transition: { duration: 0.8, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] },
  },
};

const listItems = [
  "Agile Development Methodology",
  "Cloud-Native Architecture Experts",
  "User-Centric Design Philosophy",
];

export default function About() {
  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        <motion.div
          variants={slideIn("left")}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-6 text-left"
        >
          <span className="text-xs uppercase tracking-wider text-secondary font-bold">Who We Are</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-container leading-tight">
            Pioneering Progress Through Code
          </h2>
          <p className="text-body-lg text-sm sm:text-base text-gray-600 leading-relaxed">
            Bhavin Technolabs is more than just a software house. We are a team of passionate engineers and designers committed to pushing the boundaries of what&apos;s possible in the digital realm.
          </p>

          <ul className="space-y-4 pt-2">
            {listItems.map((item, i) => (
              <motion.li
                key={i}
                custom={i}
                variants={listItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                className="flex items-center gap-3"
              >
                <svg className="w-5 h-5 text-secondary shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold text-sm sm:text-base text-gray-700">{item}</span>
              </motion.li>
            ))}
          </ul>

          <div className="pt-4">
            <Button href="/about" variant="secondary" size="lg" className="hover:bg-transparent hover:text-primary border-2 border-transparent hover:border-primary duration-500">
              Learn More About Us
            </Button>
          </div>
        </motion.div>

        <motion.div
          variants={slideIn("right")}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative flex justify-center mt-10 lg:mt-0"
        >
          <img
            alt="About Bhavin Technolabs"
            className="w-full max-w-[500px] h-auto rounded-2xl shadow-2xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxtJpAAgwfNwOCCBIaNU3mlFoUNZ9q-NAkhcZkWu9H0ntwtuB0EM0HWiEB_V0_6qlBVKZtWbrazgh4yNP42D0okn6wWHvXXIIcIazZqqZ4qD1ZLWJ12araTXAbawMCaRT8p0VXTeiJLmPs92CP-D52z0_qVOLLlcQassT_157EFn8JgF4aW2LQvFl6jrVfsBumnIfFypp_t9qqR1ZTgAo5L5ODQ_A5w3TxAkiXyWlM544BQBTFR-FjoHVB_nMDYIZXlYYibDGrui8j"
          />
          <motion.div
            variants={badgeVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="absolute -bottom-6 left-4 sm:-left-6 bg-secondary p-5 sm:p-6 rounded-xl shadow-xl text-white text-left"
          >
            <div className="text-2xl sm:text-3xl font-extrabold">100%</div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-widest opacity-80 font-bold mt-1">Commitment</div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

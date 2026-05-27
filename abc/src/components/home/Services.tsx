"use client";

import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    icon: (
      <svg className="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
    title: "Web Development",
    desc: "Responsive, high-performance websites built with the latest frameworks to drive engagement and results.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
    ),
    title: "App Development",
    desc: "Native and cross-platform mobile applications designed for seamless user experiences on iOS and Android.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    ),
    title: "Software Development",
    desc: "Custom enterprise software solutions that automate workflows and scale with your growing business needs.",
  },
];

const headingVariants = {
  hidden: { y: -30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const cardVariants = {
  hidden: { y: 60, opacity: 0, scale: 0.94 },
  visible: (i: number) => ({
    y: 0, opacity: 1, scale: 1,
    transition: { duration: 0.6, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Services() {
  return (
    <section className="bg-[#F4F7FC] py-16 md:py-24 mt-8">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12 md:mb-16 space-y-4"
        >
          <span className="inline-block text-xs uppercase tracking-wider text-secondary bg-secondary/15 px-4 py-1.5 rounded-full font-bold">
            Our Expertise
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-container">
            Tailored Digital Solutions
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="group bg-white p-6 sm:p-10 rounded-xl border border-gray-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary transition-all">
                  {svc.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-4 text-primary-container">{svc.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{svc.desc}</p>
              </div>
              <div className="h-1 w-0 bg-secondary group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

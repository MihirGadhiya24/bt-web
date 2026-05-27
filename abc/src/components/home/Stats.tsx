"use client";

import React, { useEffect, useState, useRef } from "react";
import { Briefcase, Users, Award, Cpu } from "lucide-react";
import { motion } from "framer-motion";

function CountUp({ end, duration = 1500 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easedProgress * end));
            if (progress < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={elementRef}>{count}</span>;
}

const statsData = [
  { end: 50, label: "Projects Done", icon: Briefcase, accent: "text-blue-600 bg-blue-50/50 border-blue-100/50" },
  { end: 30, label: "Happy Clients", icon: Users, accent: "text-orange-600 bg-orange-50/50 border-orange-100/50" },
  { end: 5, label: "Years Exp.", icon: Award, accent: "text-emerald-600 bg-emerald-50/50 border-emerald-100/50" },
  { end: 10, label: "Team Experts", icon: Cpu, accent: "text-purple-600 bg-purple-50/50 border-purple-100/50" },
];

const cardVariants = {
  hidden: { y: 50, opacity: 0, scale: 0.92 },
  visible: (i: number) => ({
    y: 0, opacity: 1, scale: 1,
    transition: { duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Stats() {
  return (
    <section className="relative z-20 md:px-16 -mt-12 mx-margin-mobile md:mx-margin-desktop xl:mx-auto max-w-container-max px-margin-mobile md:px-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="stat-card bg-white rounded-2xl p-6 border border-gray-100/80 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-gray-500 font-bold">{stat.label}</div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight flex items-center">
                    <CountUp end={stat.end} />
                    <span className="ml-0.5">+</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110 shrink-0 ${stat.accent}`}>
                  <Icon size={22} className="group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    tag: "Innovation & Technology",
    heading1: "Empowering Your",
    heading2: "Digital Future",
    phrases: ["Web Solutions", "App Development", "Custom Software"],
    description: "We transform complex business challenges into seamless digital experiences through cutting-edge technology and innovative software solutions.",
  },
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2072&auto=format&fit=crop",
    tag: "Web & App Development",
    heading1: "Build Powerful",
    heading2: "Digital Products",
    phrases: ["React & Next.js", "Mobile Apps", "UI/UX Design"],
    description: "From sleek web apps to scalable mobile platforms, we craft fast, reliable, and beautiful products tailored to your business needs.",
  },
  {
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2072&auto=format&fit=crop",
    tag: "Cloud & Infrastructure",
    heading1: "Scale Without",
    heading2: "Limits",
    phrases: ["Cloud Architectures", "DevOps & CI/CD", "Microservices"],
    description: "Deploy on world-class cloud infrastructure with zero downtime. Our DevOps experts handle architecture, security, and performance so you can focus on growth.",
  },
];

const ALL_PHRASES = slides.flatMap((s) => s.phrases);

function TypingText() {
  const [typingText, setTypingText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = ALL_PHRASES[phraseIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (typingText.length < currentPhrase.length) {
        timer = setTimeout(() => setTypingText(currentPhrase.substring(0, typingText.length + 1)), 120);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (typingText.length > 0) {
        timer = setTimeout(() => setTypingText(currentPhrase.substring(0, typingText.length - 1)), 50);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % ALL_PHRASES.length);
        }, 150);
      }
    }

    return () => clearTimeout(timer);
  }, [typingText, isDeleting, phraseIndex]);

  return (
    <span className="text-secondary typing-cursor font-bold whitespace-nowrap">
      {typingText}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative min-h-[600px] sm:min-h-[700px] lg:min-h-[920px] flex items-center overflow-hidden pt-28 pb-20">
      {/* Background slides */}
      {slides.map((s, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${s.image}')` }}
          animate={{ opacity: i === current ? 1 : 0 }}
          transition={{ duration: 1 }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-br from-[#033885]/60 to-[#0b1d3a]/72 z-[1]" />
      <div className="absolute inset-0 particle-bg opacity-30 z-[1]" />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="text-white space-y-6 text-left max-lg:text-center max-lg:max-w-2xl max-lg:mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={itemVariants} className="text-xs font-semibold tracking-widest uppercase text-secondary">
              {slide.tag}
            </motion.p>

            <motion.h1 variants={itemVariants} className="font-hero-h1 text-3xl sm:text-5xl lg:text-[58px] leading-tight font-extrabold tracking-tight text-white">
              {slide.heading1} <br className="hidden sm:inline" />
              <span className="text-secondary">{slide.heading2}</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="font-headline-md text-lg sm:text-2xl min-h-[3rem] h-auto flex flex-wrap items-center gap-x-2 gap-y-1 max-lg:justify-center pb-2 text-[#F5F5F5]">
              <span className="whitespace-nowrap text-[#F5F5F5]">Expertise in </span>
              <TypingText />
            </motion.div>

            <motion.p variants={itemVariants} className="text-body-lg text-base sm:text-lg text-[#F5F5F5] max-w-xl max-lg:mx-auto leading-relaxed">
              {slide.description}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4 max-lg:justify-center">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="hover:bg-transparent hover:text-secondary border-2 border-transparent hover:border-secondary duration-500"
              >
                Get A Quote
              </Button>
              <Button
                href="/about"
                variant="outline"
                size="lg"
                className="hover:bg-transparent duration-500"
              >
                Explore More
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="relative max-lg:hidden flex justify-center">
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-on-tertiary-container/10 blur-3xl rounded-full pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

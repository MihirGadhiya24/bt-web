"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Bell, Factory, Code, Power } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import logoo from "../../../public/logoo.png";

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.7, delay },
});

const services = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mx-auto">
        <rect width="48" height="48" rx="10" fill="#EEF2FF" />
        <rect x="16" y="10" width="16" height="28" rx="3" stroke="#6366f1" strokeWidth="2" />
        <rect x="19" y="32" width="10" height="2" rx="1" fill="#6366f1" />
      </svg>
    ),
    title: "Mobile App Development",
    desc: "Transforming ideas into intuitive and dynamic mobile application experiences.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mx-auto">
        <rect width="48" height="48" rx="10" fill="#EEF2FF" />
        <circle cx="24" cy="24" r="8" stroke="#6366f1" strokeWidth="2" />
        <path d="M16 16l4 4M28 28l4 4M28 16l4-4M16 28l-4 4" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Game App Development",
    desc: "Crafting immersive and captivating gaming experiences for diverse platforms.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mx-auto">
        <rect width="48" height="48" rx="10" fill="#EEF2FF" />
        <rect x="10" y="14" width="28" height="18" rx="2" stroke="#6366f1" strokeWidth="2" />
        <path d="M18 36h12M24 32v4" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Web App Development",
    desc: "Empowering businesses with scalable and customizable web application development.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mx-auto">
        <rect width="48" height="48" rx="10" fill="#EEF2FF" />
        <path d="M20 16l-6 8 6 8M28 16l6 8-6 8" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "UX/UI Development",
    desc: "Elevating digital interactions through sleek, user-centric design and seamless user experiences.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mx-auto">
        <rect width="48" height="48" rx="10" fill="#EEF2FF" />
        <rect x="10" y="12" width="12" height="24" rx="2" stroke="#6366f1" strokeWidth="2" />
        <rect x="26" y="12" width="12" height="24" rx="2" stroke="#6366f1" strokeWidth="2" />
      </svg>
    ),
    title: "CMS Development",
    desc: "Empowering your online presence with dynamic content management tailored to your needs.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12 mx-auto">
        <rect width="48" height="48" rx="10" fill="#EEF2FF" />
        <path d="M14 16h20l-2 16H16L14 16z" stroke="#6366f1" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="20" cy="36" r="2" fill="#6366f1" />
        <circle cx="30" cy="36" r="2" fill="#6366f1" />
        <path d="M10 12h4" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Ecommerce Solution",
    desc: "Transforming your vision into a thriving digital marketplace with cutting-edge functionality.",
  },
];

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
            const progress = Math.min(
              (timestamp - startTimestamp) / duration,
              1,
            );
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easedProgress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [end, duration]);

  return <span ref={elementRef}>{count}</span>;
}

const statsRow = [
  { val: 10, suffix: "+", label: "Years Of Experience" },
  { val: 12, suffix: "+", label: "Countries" },
  { val: 100, suffix: "+", label: "Technical Experts" },
  { val: 500, suffix: "+", label: "Solutions Provided" },
];

const succeedCards = [
  {
    title: "Technical Expertise",
    desc: "Leveraging cutting-edge technology for precise execution.",
    icon: Bell,
  },
  {
    title: "Industry Standards",
    desc: "Compliant solutions built for lasting success.",
    icon: Factory,
  },
  {
    title: "Clear Navigation",
    desc: "Intuitive pathways enhancing user engagement.",
    icon: Code,
  },
  {
    title: "Rich Experience",
    desc: "Years of expertise driving innovative solutions.",
    icon: Power,
  },
];

const clients = [
  "APEX IT SOLUTIONS", "DELTAPRIME", "VERTEX", "OPTITECH", "NEXGEN",
  "CYNERGITECH", "TECHNOVA", "NETFUSION", "PRIMENET", "BLUEWAVE",
];

const testimonials = [
  {
    name: "Benjamin Foster",
    role: "Cloud Lead, WebWise Solutions",
    avatar: "https://randomuser.me/api/portraits/men/41.jpg",
    quote:
      "Bhavin Technolabs demonstrated exceptional skills in our MERN Stack web app project. Their tailored solutions perfectly met our requirements, and their proactive communication made the entire process seamless.",
  },
  {
    name: "Sarah Martinez",
    role: "CTO, Nexus Retail Ltd",
    avatar: "https://randomuser.me/api/portraits/women/55.jpg",
    quote:
      "The ecommerce platform built by Bhavin Technolabs transformed our business and drove a 150% increase in online sales within just six months. Absolutely outstanding team!",
  },
];

export default function ServicesPage() {
  const [slide, setSlide] = useState(0);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div
        className="relative pt-36 pb-28 text-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#033885]/75" />
        <div className="relative z-10 space-y-4">
          <motion.h1
            className="text-4xl sm:text-5xl font-extrabold text-white tracking-widest uppercase"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            Services
          </motion.h1>
          <motion.div
            className="flex justify-center items-center gap-2 text-white/70 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-white/40">/</span>
            <span>Services</span>
          </motion.div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-3xl sm:text-4xl font-extrabold text-gray-800 leading-tight">
                Explore Our<br />
                <span className="text-gray-800">Services</span>
              </p>
              <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mt-2">Innovative Tailored Solutions</p>
              <div className="h-0.5 w-16 bg-[#033885] rounded-full mt-3" />
            </div>
            <div className="lg:col-span-7 flex items-center">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-[#033885]">Bhavin Technolabs Pvt. Ltd.</strong> has been a trusted partner for enterprises worldwide, leveraging over a decade of expertise to maximize the potential of Mobile Apps, Game Development, CMS, and Ecommerce solutions. We specialize in delivering end-to-end web services, encompassing development, testing, migration, updates, support, and maintenance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.08)}
                className="border border-gray-100 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 text-center space-y-4 group"
              >
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {svc.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">{svc.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-16 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1400&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#333]/75" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          {statsRow.map((s, i) => (
            <div key={i} className="space-y-1">
              <div className="text-4xl font-extrabold">
                <CountUp end={s.val} />{s.suffix}
              </div>
              <div className="text-xs text-white/70 font-semibold uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white text-center">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 space-y-12">
          <motion.div {...fadeUp()}>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 uppercase tracking-wider">
              We Can Help You To{" "}
              <span className="text-[#033885]">Succeed</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-4 max-w-xl mx-auto leading-relaxed">
              Through our tailored solutions and dedicated support, we empower your journey, ensuring confidence and unparalleled success in achieving your digital goals.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-gray-200/80 border border-gray-200/80 rounded-xl overflow-hidden shadow-sm">
            {succeedCards.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={i}
                  {...fadeUp(i * 0.1)}
                  className="bg-[#f8fafc] hover:bg-white p-8 sm:p-10 flex flex-col items-center text-center space-y-6 transition-all duration-500 cursor-pointer group relative hover:shadow-2xl hover:z-10"
                >
                  <h3 className="font-bold text-gray-800 text-sm sm:text-base uppercase tracking-wider">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-[220px] flex-grow">{c.desc}</p>
                  <div className="w-12 h-12 rounded-full bg-[#033885] flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 shadow-md group-hover:shadow-lg shrink-0">
                    <Icon size={20} className="stroke-2" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <div
        className="py-6"
        style={{ background: "linear-gradient(90deg, #033885 0%, #0b1d3a 100%)" }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            {/* <p className="text-white font-bold text-lg">Bhavin Technolabs</p> */}
            <Image
              src={logoo}
              alt="logo"
              className="w-40 h-auto mb-5"
            />            <p className="text-white/60 text-xs uppercase tracking-widest font-semibold">Hire Our Dedicated Team Now</p>
          </div>
          <Button
            href="/contact"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-[#033885] rounded-lg px-8 py-3 text-sm font-bold"
          >
            Get A Quote Today
          </Button>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Start Working With Us</p>
            <h2 className="text-3xl font-bold text-gray-800">Our Clients</h2>
            <p className="text-sm text-gray-500 max-w-xl leading-relaxed">
              Explore the esteemed companies that have entrusted us with their projects, showcasing our commitment to excellence and client satisfaction through their words.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {clients.map((name, i) => (
              <div
                key={i}
                className="border border-gray-100 rounded-xl py-5 px-3 flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <span className="text-[10px] font-bold text-gray-400 tracking-wider text-center">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Testimonials</p>
            <h2 className="text-3xl font-bold text-gray-800 leading-tight">
              What Clients<br />Says...
            </h2>
            <div className="h-1 w-12 bg-[#033885] rounded-full" />
          </div>
          <div className="lg:col-span-8">
            <div className="relative">
              <button
                onClick={() => setSlide((p) => (p === 0 ? testimonials.length - 1 : p - 1))}
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow hover:shadow-md"
              >
                <ChevronLeft size={16} />
              </button>

              <motion.div
                key={slide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonials[slide].avatar}
                    alt={testimonials[slide].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-gray-100"
                  />
                  <div>
                    <p className="font-bold text-sm text-gray-800">{testimonials[slide].name}</p>
                    <p className="text-xs text-gray-400">{testimonials[slide].role}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed italic line-clamp-2">
                  &ldquo;{testimonials[slide].quote}&rdquo;
                </p>
                <div className="text-3xl text-[#033885] font-serif leading-none select-none">&ldquo;</div>
              </motion.div>

              <button
                onClick={() => setSlide((p) => (p === testimonials.length - 1 ? 0 : p + 1))}
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow hover:shadow-md"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-24 relative text-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#1a1a2e]/80" />
        <div className="relative z-10 space-y-5 max-w-xl mx-auto px-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Inquire Now For Business</p>
          <h2 className="text-4xl font-extrabold text-[#FE820D] leading-tight">Free Consultation</h2>
          <p className="text-sm text-white/70 leading-relaxed">
            Discuss your requirements with our engineers today and get a complimentary implementation blueprint.
          </p>
          <Button
            href="/contact"
            className="hover:bg-transparent hover:text-secondary border-2 border-transparent hover:border-secondary duration-500"
          >
            Get Free Consultation
          </Button>
        </div>
      </section>
    </div>
  );
}

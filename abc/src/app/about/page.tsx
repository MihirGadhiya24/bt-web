"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.7, delay },
});

const coreValues = [
  {
    gif: "/innovation.gif",
    png: "/innovation.png",
    title: "Innovation",
    desc: "We thrive on innovation, constantly pushing the boundaries of what is possible to create transformative solutions.",
  },
  {
    gif: "/check.gif",
    png: "/check.png",
    title: "Integrity",
    desc: "The foundation of our company, guiding every decision and action, ensuring trust and credibility.",
  },
  {
    gif: "/validation.gif",
    png: "/validation.png",
    title: "Excellence",
    desc: "Setting high standards, continuously raising the bar, and striving for excellence in all endeavours.",
  },
  {
    gif: "/community.gif",
    png: "/community.png",
    title: "Collaboration",
    desc: "Harnessing teamwork and collective intelligence, fostering synergy and innovation.",
  },
];

function ValueCard({ v, i }: { v: (typeof coreValues)[0]; i: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      {...fadeUp(i * 0.1)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative p-[2px] rounded-xl overflow-hidden cursor-pointer group bg-gray-100 hover:shadow-xl transition-all duration-500 h-full flex flex-col"
    >
      {/* Animated rotating border beam on hover */}
      <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_30%,#033885_50%,#FE820D_70%,transparent_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-[spin_4s_linear_infinite] z-0" />

      {/* Card Content */}
      <div className="relative bg-white p-8 rounded-[10px] flex flex-col items-center text-center space-y-4 h-full w-full z-10 transition-colors duration-300">
        <div className="w-24 h-24 flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 relative">
          <div className="w-full h-full flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-300">
            {hovered ? (
              <img
                src={v.gif}
                alt={v.title}
                className="w-24 h-24 object-contain"
              />
            ) : (
              <img
                src={v.png}
                alt={v.title}
                className="w-24 h-24 object-contain"
              />
            )}
          </div>
        </div>
        <h3 className="font-bold text-gray-800 uppercase text-xl tracking-widest">{v.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
      </div>
    </motion.div>
  );
}

const timelineItems = [
  { year: "2013", side: "left", title: "Dare To Dream", desc: "First-think, second-dream, third-believe and finally-dare. Founded Bhavin Technolabs with a core team of visionaries to help clients in the IT sector.", icon: "🚀" },
  { year: "2017", side: "right", title: "Rapid Evolution", desc: "To cater to the growing demand, we expanded our reach by setting up another round of scale. The division count is 3.", icon: "⚡" },
  { year: "2015", side: "left", title: "Journey Started", desc: "Bhavin Technolabs made a presentation at Techno Expo. With division count to 1k.", icon: "🛤️" },
  { year: "2018", side: "right", title: "Addicted to Better", desc: "Quest for continuous improvement. Moved into our state-of-the-art corporate hub. Division count: 5k.", icon: "📈" },
  { year: "2016", side: "left", title: "Establish Trust", desc: "Qtonz Infosoft laid a strong foundation and built solid trust with offering its IT solutions. With division count to 2k.", icon: "🤝" },
  { year: "2019", side: "right", title: "Historic Milestone", desc: "Expansion of our services beyond boundaries created many milestones across diverse clients. Division count: 6k.", icon: "🏆" },
  { year: "2017", side: "left", title: "Hiring Top Talents", desc: "We double up our strength by constantly recruiting and hiring strong talents through our campus placement drives. With division count to 3k.", icon: "👥" },
  { year: "2020", side: "right", title: "Transformed Digitally", desc: "We took on the challenge of work from home amidst global environment, enhancing our remote-first infrastructure. Division count to 7k.", icon: "💻" },
  { year: "2018", side: "left", title: "Significant Growth", desc: "The company has grown substantially and one of our most funded agencies division currently. With count to 4k.", icon: "📊" },
  { year: "2021", side: "right", title: "Incredible Expansion", desc: "We expect the extent subjects in upcoming years. With expansion of services and increased clients. Division count to 8k+.", icon: "🌍" },
];

const testimonials = [
  {
    name: "Michael Anderson",
    role: "CEO, DataTech Solutions",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "Bhavin Technolabs delivered exceptional web app and CMS development services for our business. Their professionalism, prompt communication, and ability to tailor solutions to our specific needs were commendable. Thank you for helping us establish a strong online presence!",
  },
  {
    name: "Sarah Jenkins",
    role: "CTO, InnoTech Corp",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "Working with Bhavin Technolabs transformed our digital infrastructure. The team is highly skilled, proactive, and delivered beyond our expectations. They are now our go-to technology partner for all digital projects.",
  },
];

export default function AboutPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div
        className="relative pt-36 pb-24 text-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#033885]/70" />
        <div className="relative z-10 space-y-4">
          <motion.h1
            className="text-4xl sm:text-5xl font-extrabold text-white tracking-widest uppercase"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            About Us
          </motion.h1>
          <motion.div
            className="flex justify-center items-center gap-2 text-white/80 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-white/50">/</span>
            <span className="text-white/60">About Us</span>
          </motion.div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.h2 {...fadeUp()} className="text-2xl font-bold text-center text-gray-800 mb-12">
            Who Is Bhavin Technolabs?
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div {...fadeUp(0.1)} className="space-y-5">
              <p className="text-sm text-gray-600 leading-relaxed">
                We are Bhavin Technolabs, a leading web technology company. Established in 2013 with a mission to serve Mobile Sites, Mobile Applications and Web Applications.
              </p>
              <div className="bg-gray-50 border-l-4 border-gray-300 rounded-r-xl px-6 py-5">
                <p className="text-base italic text-gray-700 leading-relaxed font-medium">
                  {"“...Believe in your dreams, embrace them with passion, and watch as they transform into the reality you’ve always envisioned”"}
                </p>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-[#033885]">Bhavin Technolabs Pvt Ltd</strong>{" "}
                is not a technology firm, we are architects of digital evolution. Dedicated to harnessing the power of technology, driving growth, creating lasting value, fostering innovation and connectivity. We strive to deliver that technology should not only solve problems but inspire new possibilities.
              </p>
            </motion.div>
            <motion.div {...fadeUp(0.2)} className="space-y-5">
              <p className="text-sm text-gray-600 leading-relaxed">
                At Bhavin, we pride ourselves on being a pioneering force in the digital landscape, driven by a passion for creativity, technology, and client satisfaction. Since our inception in 2013, we have continually evolved, transforming from a budding startup into a dynamic leader in mobile application development. Our global track record in diverse domains speaks for itself.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Founded on the principles of integrity and innovation, <strong className="text-[#033885]">Bhavin Technolabs Pvt Ltd</strong>{" "}
                emerged from a shared vision to revolutionize the digital landscape. From humble beginnings, we have grown from a small team to a prominent globally. At our heart is a dedication to our clientele pursuit of excellence and unwavering dedication to our clients&apos; success.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                At Bhavin Technolabs we value and cherish our long-term collaborations, and relationships. We believe in fostering long-term relationships built on transparency, honesty, and mutual respect. Our goal is to not only meet but exceed expectations, delivering solutions that drive tangible results and lasting impact.
              </p>
            </motion.div>
          </div>

          <motion.div {...fadeUp(0.3)} className="mt-14 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1400&auto=format&fit=crop"
              alt="Dream Believe Achieve"
              className="w-full h-64 object-cover"
            />
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <motion.h2 {...fadeUp()} className="text-2xl font-bold text-gray-800 mb-3">Why Choosing Us</motion.h2>
          <div className="h-1 w-12 bg-[#033885] mx-auto mb-12 rounded-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((v, i) => (
              <ValueCard key={i} v={v} i={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <motion.div
            initial={{ y: -55, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-80 lg:h-auto min-h-[340px] bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop')` }}
          />
          <motion.div
            initial={{ x: 55, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white px-10 py-16 flex flex-col justify-center space-y-5"
          >
            <h2 className="text-2xl font-bold text-gray-800">Our Vision</h2>
            <div className="h-1 w-12 bg-[#033885] rounded-full" />
            <p className="text-sm text-gray-600 leading-relaxed">
              At <strong className="text-[#033885]">Bhavin Technolabs Pvt Ltd</strong>{" "}
              our vision is to pioneer transformative technological solutions that transcend boundaries, enriching lives and shaping a future where innovation is synonymous with progress. We envision a world where cutting-edge technologies empower businesses and individuals alike, fostering connectivity, efficiency, and sustainability across all sectors. With a steadfast commitment to pushing the boundaries of what&apos;s possible, we aspire to be leaders in driving positive change and crafting a legacy of innovation that inspires generations to come.
            </p>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <motion.div
            initial={{ x: -55, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-gray-50 px-10 py-16 flex flex-col justify-center space-y-5 order-2 lg:order-1"
          >
            <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
            <div className="h-1 w-12 bg-[#033885] rounded-full" />
            <p className="text-sm text-gray-600 leading-relaxed">
              Our Mission at Bhavin Technolabs is to be catalysts for digital evolution, empowering businesses to thrive in an ever-changing landscape through innovative technology solutions. We are dedicated to harnessing the power of technology to solve complex challenges, drive growth, and create lasting value for our clients and communities. By fostering a culture of collaboration, excellence, and integrity, we aim to continuously adapt and innovate, keeping our clients at the forefront of their industries, helping them achieve their goals and exceed expectations.
            </p>
          </motion.div>
          <motion.div
            initial={{ y: 55, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-80 lg:h-auto min-h-[340px] bg-cover bg-center order-1 lg:order-2"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop')` }}
          />
        </div>
      </section>

      <section
        className="py-20 relative overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#0b1d3a]/85" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white space-y-8">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold">Testimonials</p>
            <h2 className="text-2xl font-bold">What Client Says</h2>
          </div>
          <div className="min-h-[180px] flex flex-col items-center justify-center gap-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="flex flex-col items-center justify-center gap-6 w-full"
              >
                {testimonials[activeSlide].avatar && (
                  <img
                    src={testimonials[activeSlide].avatar}
                    alt={testimonials[activeSlide].name}
                    className="w-16 h-16 rounded-full border-2 border-white/30 object-cover mx-auto"
                  />
                )}
                <p className="text-sm sm:text-base text-gray-300 italic leading-relaxed max-w-2xl line-clamp-3">
                  &ldquo;{testimonials[activeSlide].quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-white text-sm">{testimonials[activeSlide].name}</p>
                  <p className="text-xs text-gray-400">{testimonials[activeSlide].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center items-center gap-4">
            <button
              onClick={() => setActiveSlide((p) => (p === 0 ? testimonials.length - 1 : p - 1))}
              className="w-9 h-9 border border-white/30 rounded-full flex items-center justify-center hover:border-white transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-2 rounded-full transition-all ${i === activeSlide ? "bg-white w-6" : "bg-white/30 w-2"}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActiveSlide((p) => (p === testimonials.length - 1 ? 0 : p + 1))}
              className="w-9 h-9 border border-white/30 rounded-full flex items-center justify-center hover:border-white transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section
        className="py-20 relative overflow-hidden text-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1581579901401-ce5a83514ca3?q=80&w=2158&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#033885]/80" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white space-y-6">
          <h2 className="text-2xl font-bold">Get In Touch</h2>
          <p className="text-sm text-white/80 max-w-xl mx-auto leading-relaxed">
            Connect with us on social media channels to stay updated on the latest news, innovations, and community events. Follow us for engaging content and direct communication.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Button href="/contact" size="lg" variant="primary" className="hero-btn hover:bg-transparent hover:text-secondary border-2 border-transparent hover:border-secondary duration-500">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

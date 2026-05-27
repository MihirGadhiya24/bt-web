"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.7, delay },
});

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      subject: "Cloud Infrastructure",
    },
  });

  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <div
        className="relative pt-36 pb-24 text-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #033885 0%, #0b1d3a 100%)",
        }}
      >
        <div className="absolute inset-0 particle-bg opacity-10" />
        <div className="relative z-10 space-y-5 max-w-3xl mx-auto px-6">
          <motion.h1
            className="text-4xl sm:text-5xl font-bold text-white"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            Contact Us
          </motion.h1>
          <motion.p
            className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Partner with us to transform your vision into reality. Our team of experts is ready to scale your technical infrastructure and drive innovation.
          </motion.p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <motion.div
              {...fadeUp()}
              className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-8">Send Us a Message</h2>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center space-y-4">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 border border-green-100">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Message Sent!</h3>
                  <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                    Thank you for reaching out. We&apos;ll respond within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); reset(); }}
                    className="mt-4 text-xs font-semibold text-[#033885] border border-[#033885] rounded-lg px-5 py-2 hover:bg-[#033885] hover:text-white transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        {...register("name", {
                          required: "Name is required",
                          minLength: { value: 2, message: "Name must be at least 2 characters" },
                        })}
                        className={`w-full px-4 py-3 border rounded-lg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#033885] transition-colors bg-gray-50 ${
                          errors.name ? "border-red-400" : "border-gray-200"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                          },
                        })}
                        className={`w-full px-4 py-3 border rounded-lg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#033885] transition-colors bg-gray-50 ${
                          errors.email ? "border-red-400" : "border-gray-200"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Subject</label>
                    <div className="relative">
                      <select
                        {...register("subject")}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-[#033885] transition-colors bg-gray-50 appearance-none pr-10"
                      >
                        <option>Cloud Infrastructure</option>
                        <option>Web Development</option>
                        <option>Mobile App Development</option>
                        <option>UI/UX Design</option>
                        <option>General Enquiry</option>
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Message</label>
                    <textarea
                      rows={6}
                      placeholder="How can we help your business?"
                      {...register("message", {
                        required: "Message is required",
                        minLength: { value: 10, message: "Message must be at least 10 characters" },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#033885] transition-colors bg-gray-50 resize-none ${
                        errors.message ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="bg-[#FE820D] hover:bg-orange-600 active:scale-95 text-white font-bold text-sm px-8 py-3.5 rounded-lg shadow-md transition-all cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </motion.div>

            <div className="lg:col-span-5 space-y-5">
              {[
                {
                  label: "PHONE",
                  title: "+919939983083",
                  desc: "Mon - Fri, 9am - 6pm IST",
                  icon: Phone,
                  iconBg: "bg-blue-50 text-blue-500",
                },
                {
                  label: "EMAIL",
                  title: "hello@bhavintech.com",
                  desc: "Expect a response within 24h",
                  icon: Mail,
                  iconBg: "bg-blue-50 text-blue-500",
                },
                {
                  label: "OFFICE",
                  title: "Cyber City Hub",
                  desc: "Floor 12, Tech Tower 4, Bangalore, India",
                  icon: MapPin,
                  iconBg: "bg-blue-50 text-blue-500",
                },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={i}
                    {...fadeUp(i * 0.1)}
                    className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-gray-400 tracking-widest uppercase mb-0.5">{card.label}</p>
                      <h4 className="text-base font-bold text-gray-800">{card.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{card.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...fadeUp()}
            className="relative h-80 sm:h-96 lg:h-[420px] rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1400&auto=format&fit=crop"
              alt="Headquarters map"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#033885]/50" />
            <div className="absolute bottom-8 left-8">
              <div className="bg-white rounded-xl p-6 shadow-xl max-w-xs space-y-2">
                <p className="text-xs font-bold text-gray-800">Our Headquarters</p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Visit us at the heart of Bangalore&apos;s tech ecosystem for a personalized consultation.
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#FE820D] hover:underline mt-1"
                >
                  Open in Maps <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

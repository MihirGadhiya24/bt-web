"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export default function CTA() {
  return (
    <section
      className="relative py-24 overflow-hidden text-center"
      style={{
        background: "linear-gradient(135deg, #033885 0%, #0b1d3a 100%)",
      }}
    >
      <div className="absolute inset-0 particle-bg opacity-10 pointer-events-none" />

      {/* Glow blobs */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-secondary/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop space-y-6">
        <motion.p
          className="text-xs uppercase tracking-widest text-secondary font-bold"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Ready to Get Started?
        </motion.p>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Let&apos;s Build Something <span className="text-secondary">Amazing</span> Together
        </motion.h2>

        <motion.p
          className="text-white/70 text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Partner with Bhavin Technolabs to transform your vision into a powerful digital product. Get a free consultation today.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 justify-center pt-4"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="hover:bg-transparent hover:text-secondary border-2 border-transparent hover:border-secondary duration-500"
          >
            Get A Free Quote
          </Button>
          <Button
            href="/services"
            variant="outline"
            size="lg"
            className="hover:bg-transparent duration-500"
          >
            Explore Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

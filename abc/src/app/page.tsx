import React from "react";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import TechStack from "@/components/home/TechStack";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-on-surface font-body-md overflow-x-hidden">
      <Hero />
      <Stats />
      <Services />
      <About />
      <TechStack />
      <Process />
      <CTA />
      
    </main>
  );
}

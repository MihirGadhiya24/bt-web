"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import Image from "next/image";
import logoo from "../../../public/logoo.png";
export default function Footer() {
  return (
    <footer className="bg-footer-bg text-[#F5F5F5] pt-16 md:pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 particle-bg opacity-10 pointer-events-none"></div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 relative z-10">
        <div className="space-y-6">
          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex flex-col leading-none cursor-pointer inline-block"
          >
            <Image
              src={logoo}
              alt="logo"
              className="w-40 h-auto"
            />
          </Link>

          <p className="text-sm leading-relaxed text-[#F5F5F5]">
            Bhavin Technolabs Pvt Ltd is a leading provider of innovative software solutions, mobile app development, and website development services. We are dedicated to empowering businesses and training the next generation of IT professionals.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-transparent hover:text-white flex items-center justify-center transition-all duration-300 border border-white/50 hover:scale-105 text-on-primary-container/70"
              aria-label="Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-transparent hover:text-white flex items-center justify-center transition-all duration-300 border border-white/50 hover:scale-105 text-on-primary-container/70"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-transparent hover:text-white flex items-center justify-center transition-all duration-300 border border-white/50 hover:scale-105 text-on-primary-container/70"
              aria-label="LinkedIn"
            >
              <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-transparent hover:text-white flex items-center justify-center transition-all duration-300 border border-white/50 hover:scale-105 text-on-primary-container/70"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </Link>
          </div>
        </div>
        <div className="space-y-6 sm:pl-4 lg:pl-8">
          <h4 className="text-lg font-bold text-white relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-[2px] after:bg-secondary">
            Useful Links
          </h4>
          <ul className="space-y-3 pt-2">
            <li>
              <Link href="/" className="relative inline-block pb-0.5 transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="relative inline-block pb-0.5 transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="relative inline-block pb-0.5 transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="relative inline-block pb-0.5  transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="text-lg font-bold text-white relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-[2px] after:bg-secondary">
            Services
          </h4>
          <ul className="space-y-3 pt-2">
            <li>
              <Link href="/services/web-development" className="relative inline-block pb-0.5  transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                Web Development
              </Link>
            </li>
            <li>
              <Link href="/services/app-development" className="relative inline-block pb-0.5  transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                App Development
              </Link>
            </li>
            <li>
              <Link href="/services/software-development" className="relative inline-block pb-0.5  transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                Software Development
              </Link>
            </li>
            <li>
              <Link href="/services/ui-ux-design" className="relative inline-block pb-0.5  transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                UI/UX Design
              </Link>
            </li>
            <li>
              <Link href="/services/graphic-design" className="relative inline-block pb-0.5  transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                Graphic Design
              </Link>
            </li>
            <li>
              <Link href="/services/video-editing" className="relative inline-block pb-0.5  transition-colors duration-300 text-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
                Video Editing
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="text-lg font-bold text-white relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-[2px] after:bg-secondary">
            Newsletter
          </h4>
          <p className="text-sm leading-relaxed text-[#F5F5F5] pt-2">
            Stay updated with the latest news and offers from Bhavin Technolabs Pvt Ltd.
          </p>
          <div className="flex items-center overflow-hidden rounded-lg bg-black/20 border border-white/10 focus-within:border-secondary transition-all">
            <input
              type="email"
              placeholder="Enter Your E-mail"
              className="bg-transparent border-0 px-4 py-3 text-sm text-white w-full focus:outline-none focus:ring-0"
            />
            <button className="bg-secondary text-white p-3.5 hover:brightness-110 transition-all flex items-center justify-center cursor-pointer">
              <Send size={16} className="rotate-[-30deg]" />
            </button>
          </div>
        </div>

      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-16 pt-8 border-t border-white/5 relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F5F5F5] text-center md:text-left">
        <div>
          © Copyright 2026 By BHAVIN TECHNOLABS PVT LIMITED
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href="#" className="relative inline-block pb-0.5  transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
            Privacy Policy
          </Link>
          <Link href="#" className="relative inline-block pb-0.5  transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
            Terms & Conditions
          </Link>
          <Link href="#" className="relative inline-block pb-0.5  transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
            Refund Policy
          </Link>
          <Link href="#" className="relative inline-block pb-0.5  transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-secondary hover:after:w-full after:transition-all after:duration-300">
            Delivery Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
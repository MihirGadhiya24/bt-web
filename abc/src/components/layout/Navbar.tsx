"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import logoo from "../../../public/logoo.png";


export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    // { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
        ? "bg-[#033885]/80 backdrop-blur-lg border-b border-white/10 shadow-lg"
        : "bg-transparent border-b border-transparent"
        }`}>
        <div className={`flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto transition-all duration-300 ${isScrolled ? "py-3" : "py-5"
          }`}>

          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold text-white tracking-tight z-50 whitespace-nowrap"
            onClick={(e) => {
              setIsMobileMenuOpen(false);
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <Image
              src={logoo}
              alt="logo"
              className="w-40 h-auto"
              loading="eager"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                className="relative pb-1 font-medium transition-colors duration-300 text-[#F5F5F5] hover:text-white after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#FE820D] after:w-0 hover:after:w-full after:transition-all after:duration-300"
                href={link.href}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href="/contact" variant="primary" className="hover:bg-transparent hover:text-secondary border border-transparent hover:border-secondary duration-500  rounded-xl px-6 py-3">
              Get A Quote Now
            </Button>
          </div>

          <button
            className="md:hidden text-white hover:text-[#FE820D] transition-colors p-2 z-50 cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 bg-[#033885] z-40 transition-all duration-500 md:hidden flex flex-col justify-center px-margin-mobile ${isMobileMenuOpen
        ? "opacity-100 translate-y-0"
        : "opacity-0 -translate-y-full pointer-events-none"
        }`}>
        <div className="absolute inset-0 particle-bg opacity-10 pointer-events-none"></div>

        <nav className="flex flex-col gap-6 text-center text-xl font-semibold mb-8 mt-12">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              className={idx === 0
                ? "text-[#FE820D] py-2 transition-colors"
                : "text-[#F5F5F5] hover:text-[#FE820D] py-2 transition-colors"
              }
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-4">
          <Button
            href="/contact"
            variant="primary"
            className="w-full max-w-xs rounded-xl py-4 hover:bg-transparent hover:text-secondary border border-transparent hover:border-secondary duration-500"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Get A Quote Now
          </Button>
        </div>
      </div>
    </>
  );
}
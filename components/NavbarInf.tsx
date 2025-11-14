"use client";
import React, { useState, useEffect, RefObject } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

interface NavbarInfProps {
  heroRef: RefObject<HTMLDivElement | null>;
}

const NavbarInf: React.FC<NavbarInfProps> = ({ heroRef }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef?.current) return;

      // posisi bottom HeroInf relatif terhadap viewport
      const heroBottom = heroRef.current.getBoundingClientRect().bottom;

      // ketika hero sudah lewat → navbar hitam
      setIsScrolled(heroBottom < 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroRef]);

  return (
    <>
      <div
        className={`font-sans w-screen pr-5 md:pr-0 h-15 flex sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-black/70 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div className="w-1/2 md:w-2/3 flex items-center pl-4 md:pl-10">
          <Image
            src="/gencreatorhub 1.png"
            alt="logo"
            width={10000}
            height={10000}
            unoptimized
            className="w-auto h-8 md:h-10"
          />
        </div>

        {/* Menu */}
        <div className="w-1/2 md:w-1/3 pr-4 md:pr-10">
          <ul className="font-sans flex justify-end md:justify-around font-semibold h-15 items-center gap-4">
            <li className="hidden md:block">
              <a
                href="#home"
                className="text-white hover:text-blue-400 transition-colors"
              >
                Home
              </a>
            </li>

            <li className="hidden md:block">
              <a
                href="#information"
                className="text-white hover:text-blue-400 transition-colors"
              >
                Information
              </a>
            </li>

            <li className="hidden md:block">
              <a
                href="#contact"
                className="text-white hover:text-blue-400 transition-colors"
              >
                Contact
              </a>
            </li>

            {/* WhatsApp */}
            <li>
              <a href="https://wa.me/6281111018811">
                <Image
                  src="/WhatsApp.png"
                  alt="whatsapp"
                  width={1000}
                  height={1000}
                  className="h-6 w-auto md:h-8"
                />
              </a>
            </li>

            {/* Hamburger Button */}
            <li className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white p-1 relative w-6 h-6"
              >
                <span
                  className={`absolute inset-0 transition-all duration-300 ${
                    isMenuOpen
                      ? "opacity-0 rotate-180 scale-0"
                      : "opacity-100 rotate-0 scale-100"
                  }`}
                >
                  <Menu size={24} />
                </span>
                <span
                  className={`absolute inset-0 transition-all duration-300 ${
                    isMenuOpen
                      ? "opacity-100 rotate-0 scale-100"
                      : "opacity-0 -rotate-180 scale-0"
                  }`}
                >
                  <X size={24} />
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden fixed top-15 left-0 w-full bg-black/70 backdrop-blur-md z-40 overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-8 font-sans font-semibold text-white">
          <li
            className={`transform transition-all duration-500 ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <a
              href="#home"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg hover:text-blue-400 transition-colors"
            >
              Home
            </a>
          </li>

          <li
            className={`transform transition-all duration-500 ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <a
              href="#information"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg hover:text-blue-400 transition-colors"
            >
              Information
            </a>
          </li>

          <li
            className={`transform transition-all duration-500 ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg hover:text-blue-400 transition-colors"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default NavbarInf;

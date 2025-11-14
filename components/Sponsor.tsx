"use client";
import React, { useEffect, useRef } from "react";

const Sponsor: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add("visible");
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedElements = sectionEl.querySelectorAll(
      ".animate-title, .animate-diamond, .animate-platinum, .animate-gold, .animate-silver, .animate-customize"
    );

    animatedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="font-sans w-screen bg-cover bg-center flex flex-col items-center justify-center py-10 sm:py-20"
      style={{
        backgroundImage: "url('/sponsor.jpg')",
        backgroundColor: "#007AFF",
        backgroundBlendMode: "multiply",
      }}
    >
      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-title,
        .animate-diamond,
        .animate-platinum,
        .animate-gold,
        .animate-silver,
        .animate-customize {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .visible.animate-title {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        .visible.animate-diamond {
          animation: scaleIn 0.6s ease-out 0.2s forwards;
        }

        .visible.animate-platinum {
          animation: scaleIn 0.6s ease-out 0.3s forwards;
        }

        .visible.animate-gold {
          animation: fadeInLeft 0.6s ease-out 0.4s forwards;
        }

        .visible.animate-silver {
          animation: fadeInRight 0.6s ease-out 0.4s forwards;
        }

        .visible.animate-customize {
          animation: fadeInUp 0.6s ease-out 0.5s forwards;
        }
      `}</style>

      {/* Title */}
      <h1 className="text-white text-lg md:text-4xl font-bold mb-5 sm:mb-12 text-center drop-shadow-lg animate-title">
        Sponsorship Packages
      </h1>

      <div className="flex flex-col gap-4 sm:gap-8 w-full max-w-6xl px-6">
        {/* DIAMOND & PLATINUM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {/* DIAMOND */}
          <div className="border-2 border-cyan-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-diamond">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg md:text-2xl font-bold text-white">
                DIAMOND
              </h2>
              <span className="text-lg md:text-2xl font-bold text-yellow-400">
                100%
              </span>
            </div>
            <ul className="list-none text-white/90 space-y-2 text-xs md:text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Brand tercantum sebagai nama utama acara</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Logo brand di seluruh media publikasi</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Branding eksklusif di panggung utama</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Booth premium (lokasi strategis)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>1 sesi talk / speaker slot</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Mention khusus di media publikasi</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Endorsement KOL untuk brand</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Penyerangan slide iklan saat jeda acara</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Video dokumentasi khusus brand</span>
              </li>
            </ul>
          </div>

          {/* PLATINUM */}
          <div className="border-2 border-purple-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-platinum">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg md:text-2xl font-bold text-white">
                PLATINUM
              </h2>
              <span className="text-lg md:text-2xl font-bold text-yellow-400">
                70%
              </span>
            </div>
            <ul className="list-none text-white/90 space-y-2 text-xs md:text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Logo brand pada media publikasi</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Booth strategis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Social media mention</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Penyerangan slide iklan saat jeda acara</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Akses business matching</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>1 slot promosi / video brand saat acara</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Endorsement KOL untuk brand</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Penyebutan brand saat acara</span>
              </li>
            </ul>
          </div>
        </div>

        {/* GOLD & SILVER */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {/* GOLD */}
          <div className="border-2 border-yellow-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-gold">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg md:text-2xl font-bold text-white">
                GOLD
              </h2>
              <span className="text-lg md:text-2xl font-bold text-yellow-400">
                50%
              </span>
            </div>
            <ul className="list-none text-white/90 space-y-2 text-xs md:text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Logo brand pada media publikasi</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Booth standard</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Endorsement KOL untuk brand</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Social media mention</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Penyerangan slide iklan saat jeda acara</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Akses business matching</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Penyebutan brand oleh MC</span>
              </li>
            </ul>
          </div>

          {/* SILVER */}
          <div className="border-2 border-gray-300 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-silver">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg md:text-2xl font-bold text-white">
                SILVER
              </h2>
              <span className="text-lg md:text-2xl font-bold text-yellow-400">
                30%
              </span>
            </div>
            <ul className="list-none text-white/90 space-y-2 text-xs md:text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Logo brand pada media publikasi</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Endorsement KOL untuk brand</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Social media mention</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Penyebutan brand oleh MC</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 shrink-0">✓</span>
                <span>Penyerangan slide iklan saat jeda acara</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CUSTOMIZE */}
        <div className="border-2 border-pink-500 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-customize">
          <div className="mb-4">
            <h2 className="text-lg md:text-2xl font-bold text-white">
              CUSTOMIZE
            </h2>
          </div>
          <ul className="list-none text-white/90 space-y-2 text-xs md:text-sm">
            <li className="flex items-start gap-2">
              <span className="text-green-400 shrink-0">✓</span>
              <span>Logo brand sebagai supporting sponsor</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 shrink-0">✓</span>
              <span>Endorsement KOL untuk brand</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 shrink-0">✓</span>
              <span>Penyerangan slide iklan saat jeda acara</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 shrink-0">✓</span>
              <span>Penyebutan brand oleh MC</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sponsor;
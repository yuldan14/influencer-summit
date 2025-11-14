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
      ".animate-title, .animate-diamond, .animate-gold, .animate-silver, .animate-bronze, .animate-cosponsor"
    );

    animatedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="font-sans w-screen  bg-cover bg-center flex flex-col items-center justify-center py-10 sm:py-20"
      style={{
        backgroundImage: "url('/sponsor.jpg')",
        backgroundColor: "#007AFF",
        backgroundBlendMode: "multiply",
      }}
    >
      <style jsx>{`
        /* Animations */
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

        /* Default: elemen tersembunyi dulu */
        .animate-title,
        .animate-diamond,
        .animate-gold,
        .animate-silver,
        .animate-bronze,
        .animate-cosponsor {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        /* Saat terlihat di layar */
        .visible.animate-title {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        .visible.animate-diamond {
          animation: scaleIn 0.6s ease-out 0.2s forwards;
        }

        .visible.animate-gold {
          animation: scaleIn 0.6s ease-out 0.4s forwards;
        }

        .visible.animate-silver {
          animation: fadeInLeft 0.6s ease-out 0.6s forwards;
        }

        .visible.animate-bronze {
          animation: fadeInRight 0.6s ease-out 0.6s forwards;
        }

        .visible.animate-cosponsor {
          animation: fadeInUp 0.6s ease-out 0.8s forwards;
        }
      `}</style>

      {/* Title */}
      <h1 className="text-white text-lg md:text-4xl font-bold mb-5 sm:mb-12 text-center drop-shadow-lg animate-title">
        Sponsorship Packages
      </h1>

      <div className="flex flex-col gap-4 sm:gap-8 w-full max-w-6xl px-6">
        {/* DIAMOND */}
        <div className="border border-cyan-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-diamond">
          <div className="order-1 md:order-0 flex w-full justify-between ">
            <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
              DIAMOND
            </h2>
            <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
              100%
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4  ">
            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
              <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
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
              </ul>
              <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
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
          </div>
        </div>

        {/* GOLD */}
        <div className="border border-yellow-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-gold">
          <div className="order-1 md:order-0 flex justify-between">
            <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
              PLATINUM
            </h2>
            <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
              70%
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 sm:gap-4 gap-0 ">
              <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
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
              </ul>
              <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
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
        </div>

        {/* SILVER & BRONZE */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 sm:gap-8">
          {/* SILVER */}
          <div className="border border-gray-300 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-silver">
            <div className="order-1 md:order-0 flex justify-between">
              <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
                GOLD
              </h2>
              <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
                50%
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
              <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
                <ul className="list-none list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                  <li>
                    <span className="text-green-400 shrink-0">✓</span>
                    <span>Logo brand pada media publikasi</span>
                  </li>
                  <li>
                    <span className="text-green-400 shrink-0">✓</span>
                    <span>Booth standard</span>
                  </li>
                  <li>
                    <span className="text-green-400 shrink-0">✓</span>
                    <span>Endorsement KOL untuk brand</span>
                  </li>
                  <li>
                    <span className="text-green-400 shrink-0">✓</span>
                    <span>Social media mention</span>
                  </li>
                </ul>
                <ul className="listnonec list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                  <li>
                    <span className="text-green-400 shrink-0">✓</span>
                    <span>Penyerangan slide iklan saat jeda acara</span>
                  </li>
                  <li>
                    <span className="text-green-400 shrink-0">✓</span>
                    <span>Akses business matching</span>
                  </li>
                  <li>
                    <span className="text-green-400 shrink-0">✓</span>
                    <span>Penyebutan brand oleh MC</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* BRONZE */}
          <div className="border border-orange-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-bronze">
            <div className="order-1 md:order-0 flex justify-between">
              <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
                SILVER
              </h2>
              <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
                30%
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
              <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
                <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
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
                </ul>
                <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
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
          </div>
        </div>

        {/* CO-SPONSOR */}
        <div className="border border-pink-500 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-cosponsor">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
            <div className="order-1 md:order-0">
              <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">
                CUSTOMIZE
              </h2>
            </div>

            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
              <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 shrink-0">✓</span>
                  <span>Logo brand sebagai supporting sponsor</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 shrink-0">✓</span>
                  <span>Endorsement KOL untuk brand</span>
                </li>
              </ul>
              <ul className="list-none text-white/90 space-y-1 text-[12px]  md:text-sm">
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
      </div>
    </div>
  );
};

export default Sponsor;

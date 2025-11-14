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

            // ✅ Hentikan pengamatan setelah animasi pertama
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
            <div className="order-1 md:order-0">
              <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">DIAMOND</h2>
            </div>
            <div className="hidden md:block" />
            <div className="order-2 md:order-0">
              <p className="text-sm md:text-xl font-bold text-white sm:mb-2 mb-0">
                Rp 70.000.000+
              </p>
            </div>
            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
              <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                <li>Nama brand tercantum pada judul event</li>
                <li>Logo pada seluruh media publikasi</li>
                <li>Branding eksklusif di panggung utama</li>
                <li>Booth premium (strategis)</li>
                <li>1 sesi talk / speaker slot</li>
              </ul>
              <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                <li>Mention di publikasi media</li>
                <li>15 Endorsement KOL terhadap brand</li>
                <li>Awarding khusus pada brand</li>
                <li>Slide iklan brand saat jeda acara</li>
                <li>Video dokumentasi khusus brand</li>
              </ul>
            </div>
          </div>
        </div>

        {/* GOLD */}
        <div className="border border-yellow-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-gold">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
            <div className="order-1 md:order-0">
              <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">GOLD</h2>
            </div>
            <div className="hidden md:block" />
            <div className="order-2 md:order-0">
              <p className="text-sm md:text-xl font-bold text-white sm:mb-2 mb-0">
                Rp 30.000.000+
              </p>
            </div>
            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 sm:gap-4 gap-0 ">
              <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                <li>Logo di media publikasi</li>
                <li>Booth strategis</li>
                <li>Social media mention</li>
                <li>Slide iklan brand saat jeda acara</li>
              </ul>
              <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                <li>Akses business matching</li>
                <li>1 slot promosi / video brand saat acara</li>
                <li>10 Endorsement KOL terhadap brand</li>
                <li>Penyebutan saat acara</li>
              </ul>
            </div>
          </div>
        </div>

        {/* SILVER & BRONZE */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 sm:gap-8">
          {/* SILVER */}
          <div className="border border-gray-300 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-silver">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
              <div className="order-1 md:order-0">
                <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">SILVER</h2>
              </div>
              <div className="hidden md:block" />
              <div className="order-2 md:order-0">
                <p className="text-sm md:text-xl font-bold text-gray-300 mb-2">
                  Rp 15.000.000+
                </p>
              </div>
              <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
                <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                  <li>Logo di media publikasi</li>
                  <li>Booth standard</li>
                  <li>5 Endorsement KOL terhadap brand</li>
                  <li>Social media mention</li>
                </ul>
                <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                  <li>Slide iklan brand saat jeda acara</li>
                  <li>Akses business matching</li>
                  <li>Penyebutan oleh MC</li>
                </ul>
              </div>
            </div>
          </div>

          {/* BRONZE */}
          <div className="border border-orange-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300 animate-bronze">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-4">
              <div className="order-1 md:order-0">
                <h2 className="text-md md:text-2xl font-bold text-white sm:mb-2 mb-0">BRONZE</h2>
              </div>
              <div className="hidden md:block" />
              <div className="order-2 md:order-0">
                <p className="text-sm md:text-xl font-bold text-white sm:mb-2 mb-0">
                  Rp 5.000.000+
                </p>
              </div>
              <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
                <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                  <li>Logo di media publikasi</li>
                  <li>3 Endorsement KOL terhadap brand</li>
                  <li>Sosial media mention</li>
                </ul>
                <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                  <li>Penyebutan oleh MC</li>
                  <li>Slide iklan brand saat jeda acara</li>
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
                CO - SPONSOR
              </h2>
            </div>
            <div className="hidden md:block" />
            <div className="order-2 md:order-0">
              <p className="text-sm md:text-xl font-bold text-white sm:mb-2 mb-0">
                Rp 3.000.000+
              </p>
            </div>
            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-4">
              <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                <li>Logo di publikasi supporting sponsor</li>
                <li>1 Endorsement KOL terhadap brand</li>
              </ul>
              <ul className="list-disc list-inside text-white/90 space-y-1 text-[12px]  md:text-sm">
                <li>Slide iklan brand saat jeda acara</li>
                <li>Penyebutan oleh MC</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sponsor;

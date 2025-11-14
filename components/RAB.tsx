"use client";
import React, { useEffect, useRef } from "react";
import { Package, Building2, Users } from "lucide-react";

export default function RAB() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("visible");
            obs.unobserve(el); // ✅ hanya sekali per elemen
          }
        });
      },
      { threshold: 0.2 }
    );

    const animatedEls = sectionEl.querySelectorAll(
      ".animate-title, .animate-main-card, .animate-left-card, .animate-right-card, .animate-total"
    );

    animatedEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="font-sans w-full bg-linear-to-b from-white to-gray-100 flex flex-col items-center py-4 md:py-16 px-6"
    >
      
      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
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
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Default: sembunyikan sebelum terlihat */
        .animate-title,
        .animate-main-card,
        .animate-left-card,
        .animate-right-card,
        .animate-total {
          opacity: 0;
        }

        /* Saat elemen jadi visible */
        .visible.animate-title {
          animation: fadeInDown 0.6s ease-out forwards;
        }

        .visible.animate-main-card {
          animation: fadeInUp 0.6s ease-out 0.2s forwards;
        }

        .visible.animate-left-card {
          animation: fadeInLeft 0.6s ease-out 0.4s forwards;
        }

        .visible.animate-right-card {
          animation: fadeInRight 0.6s ease-out 0.4s forwards;
        }

        .visible.animate-total {
          animation: scaleIn 0.8s ease-out 0.6s forwards;
        }
      `}</style>
      {/* Star Decorations */}
      <img
        src="/Star 3.png"
        alt="Decorative Corner Graphic"
        className="absolute -top-20 right-0 w-40 md:w-60 h-auto opacity-80 pointer-events-none animate-on-scroll animate-star-top"
      />
      <img
        src="/Star 3.png"
        alt="Decorative Corner Graphic"
        className="absolute -bottom-32 -left-16 md:-bottom-30 md:-left-20 w-40 md:w-60 h-auto opacity-80 pointer-events-none animate-on-scroll animate-star-bottom"
        style={{ transform: "rotate(150deg)" }}
      />
      {/* Judul */}
      <h2 className="text-xl sm:text-4xl font-bold mb-5 sm:mb-10 text-center text-gray-800 animate-title">
        Budget Plan
      </h2>

      <div className="w-full max-w-5xl flex flex-col items-center gap-4 sm:gap-8">
        {/* Biaya Material */}
        <div className="w-full bg-gray-100 shadow-md rounded-2xl p-2 sm:p-6 border border-gray-200 animate-main-card">
          <div className="flex items-center gap-3 mb-4">
            <Package  className="text-black w-3 md:w-12" />
            <h3 className="text-xl font-semibold text-gray-800 text-[8px]  md:text-lg">
              Belanja Sewa
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 text-gray-700 text-[8px] sm:text-base">
            <span className="font-bold">Description</span>
            <span className="font-bold text-center hidden sm:block">
              Quantity
            </span>
            <span className="text-right font-bold">Total</span>

            <span>Stage Event</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp15.000.000</span>

            <span>Photo Booth</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp4.500.000</span>

            <span>Video Booth 360</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp5.500.000</span>

            <span>Booth Branding R8</span>
            <span className="text-center hidden sm:block">50 Unit</span>
            <span className="text-right">Rp50.000.000</span>

            <span>Videotron LED</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp48.000.000</span>

            <span>Sewa Venue Fullday</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp200.000.000</span>

            <span>Sound System + Mixer</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp10.500.000</span>

            <span>Lighting System</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp17.000.000</span>

            <span>Iklan Digital / Ads</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp7.000.000</span>

            <span>Genset</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp4.000.000</span>
          </div>

          <div className="flex justify-end mt-4 font-semibold text-gray-900 text-[8px] sm:text-base">
            Rp 361.500.000
          </div>
        </div>

        {/* Dua Kolom */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-2 gap-6">
          {/* Belanja Bahan */}
          <div className="bg-gray-100 shadow-md h-full md:h-full rounded-2xl p-1 sm:p-6 border border-gray-200 animate-left-card">
            <div className="flex items-center gap-1 md:gap-3 mb-4">
              <div className=" p-0 md:p-2 rounded-lg">
                <Building2 className="text-black w-3 md:w-12" />
              </div>
              <h3 className="text-[8px]  md:text-lg font-semibold text-gray-800">
                Belanja Bahan
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-y-1 text-gray-700 text-[5px] sm:text-base">
              <span className="font-semibold">Description</span>
              <span className="font-semibold text-center">Quantity</span>
              <span className="font-semibold text-right">Total</span>

              <span>Konsumsi VIP</span>
              <span className="text-center">50 Pax</span>
              <span className="text-right">Rp10.000.000</span>

              <span>Snack Box</span>
              <span className="text-center">1000 Pax</span>
              <span className="text-right">Rp20.000.000</span>

              <span>Lunch Box</span>
              <span className="text-center">1000 Pax</span>
              <span className="text-right">Rp100.000.000</span>

              <span>ATK</span>
              <span className="text-center">Package</span>
              <span className="text-right">Rp3.500.000</span>

              <span>Transport Crew</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp2.000.000</span>

              <span>Crew Fee</span>
              <span className="text-center">Crew Fee</span>
              <span className="text-right">Rp30.000.000</span>

              <span>Plakat</span>
              <span className="text-center">25 Pcs</span>
              <span className="text-right">Rp50.000.000</span>
            </div>

            <div className="flex text-[8px] sm:text-base justify-end mt-4 font-semibold text-gray-900">
              Rp215.000.000
            </div>
          </div>

          {/* Belanja Jasa Profesi */}
          <div className="bg-gray-100 shadow-md rounded-2xl p-1 sm:p-6 border border-gray-200 animate-right-card">
            <div className="flex items-center gap-1 md:gap-3 mb-4">
              <div className="p-0 md:p-2 rounded-lg">
                <Users  className="text-black w-3 md:w-12" />
              </div>
              <h3 className="text-[8px]  md:text-lg  font-semibold text-gray-800">
                Belanja Jasa Profesi
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-y-1 text-gray-700 text-[5px] sm:text-base">
              <span className="font-semibold">Description</span>
              <span className="font-semibold text-center">Quantity</span>
              <span className="font-semibold text-right">Total</span>

              <span>Host / MC</span>
              <span className="text-center">2 Person</span>
              <span className="text-right">Rp5.000.000</span>

              <span>Speaker</span>
              <span className="text-center">2 Person</span>
              <span className="text-right">Rp100.000.000</span>

              <span>Moderator</span>
              <span className="text-center">2 Person</span>
              <span className="text-right">Rp30.000.000</span>

              <span>Musisi Lokal</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp60.000.000</span>

              <span>Performance</span>
              <span className="text-center">2 Team</span>
              <span className="text-right">Rp10.000.000</span>

              <span>License Officer</span>
              <span className="text-center">4 Person</span>
              <span className="text-right">Rp4.000.000</span>

              <span>Media</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp3.500.000</span>

              <span>Publikasi & Dokumentasi</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp5.000.000</span>

              <span>Live Streaming</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp4.500.000</span>
            </div>

            <div className="flex text-[8px] sm:text-base justify-end mt-4 font-semibold text-gray-900">
              Rp222.000.000
            </div>
          </div>
        </div>

        {/* Total Anggaran */}
        <div className="bg-[#2F2CF2] text-white rounded-2xl px-5 sm:px-10 py-2 sm:py-4 shadow-lg text-center mt-2 sm:mt-6 animate-total">
          <p className="text-[10px] sm:text-base font-medium">
            Total Anggaran Keseluruhan
          </p>
          <p className="text-sm  sm:text-3xl font-bold">Rp 799.000.000</p>
        </div>
      </div>
    </section>
  );
}

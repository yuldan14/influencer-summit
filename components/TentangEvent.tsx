'use client'
import React, { useEffect, useRef } from "react";

const TentangEvent = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll(".animate-on-scroll");
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="information"
      ref={sectionRef}
      className="bg-white text-black px-4 sm:px-10 py-10 font-sans"
    >
      <style jsx>{`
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

        .animate-on-scroll {
          opacity: 0;
        }

        .animate-on-scroll.animate-visible.animate-text-left {
          animation: fadeInLeft 0.8s ease-out forwards;
        }

        .animate-on-scroll.animate-visible.animate-img-right {
          animation: fadeInRight 0.8s ease-out forwards;
        }

        .animate-on-scroll.animate-visible.animate-title {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-on-scroll.animate-visible.animate-point-1 {
          animation: scaleIn 0.5s ease-out forwards;
        }
        .animate-on-scroll.animate-visible.animate-point-2 {
          animation: scaleIn 0.5s ease-out 0.1s forwards;
        }
        .animate-on-scroll.animate-visible.animate-point-3 {
          animation: scaleIn 0.5s ease-out 0.2s forwards;
        }
        .animate-on-scroll.animate-visible.animate-point-4 {
          animation: scaleIn 0.5s ease-out 0.3s forwards;
        }
      `}</style>

      {/* ========================================================== */}
      {/* 1. BAGIAN TENTANG EVENT */}
      {/* ========================================================== */}
      <div className="flex flex-row items-center justify-between gap-4 md:gap-8 mb-10 w-full">
        {/* TEKS */}
        <div className="w-1/2 flex flex-col items-start gap-2 animate-on-scroll animate-text-left">
          <h1 className="font-bold text-[14px] sm:text-[18px] md:text-[50px] mt-2 md:mt-10 leading-tight">
            About Event
          </h1>
          <p className="text-[9px] sm:text-[14px] md:text-[18px] leading-relaxed">
            Influencer Summit merupakan event yang mempertemukan para influencer,
            brand, media, dan pelaku industri digital untuk berjejaring, berbagi
            wawasan, dan membangun kolaborasi strategis.
          </p>
        </div>

        {/* GAMBAR */}
        <div className="w-1/2 flex justify-center md:justify-end animate-on-scroll animate-img-right">
          <img
            src="/m.png"
            alt="Event Logo"
            className="max-w-[150px] sm:max-w-[120px] md:max-w-sm lg:max-w-md h-auto drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] "
          />
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. BAGIAN TUJUAN & MANFAAT */}
      {/* ========================================================== */}
      <div className="mt-10">
        <h1 className="font-bold text-[14px] sm:text-[18px] md:text-[50px] mb-6 text-left md:text-left animate-on-scroll animate-title leading-tight">
          Goals and Benefits
        </h1>

        {/* Selalu 2 kolom di semua ukuran layar */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 md:gap-4 text-[9px] sm:text-[14px] md:text-[18px] leading-relaxed">
          <div className="animate-on-scroll animate-point-1">
            <div className="flex">
              <span className="mr-1 sm:mr-2 text-gray-800">•</span>
              <p>
                Memberdayakan kreator agar memiliki kapasitas, wawasan, dan
                mindset pertumbuhan dalam industri digital.
              </p>
            </div>
          </div>

          <div className="animate-on-scroll animate-point-2">
            <div className="flex">
              <span className="mr-1 sm:mr-2 text-gray-800">•</span>
              <p>
                Membuka peluang aktivasi dan eksposur brand di komunitas kreatif
                digital.
              </p>
            </div>
          </div>

          <div className="animate-on-scroll animate-point-3">
            <div className="flex">
              <span className="mr-1 sm:mr-2 text-gray-800">•</span>
              <p>
                Mendorong kolaborasi antara kreator, brand, dan komunitas untuk
                menciptakan dampak sosial dan ekonomi yang positif.
              </p>
            </div>
          </div>

          <div className="animate-on-scroll animate-point-4">
            <div className="flex">
              <span className="mr-1 sm:mr-2 text-gray-800">•</span>
              <p>
                Membangun ekonomi kreatif yang berkelanjutan melalui kegiatan
                edukasi, networking, dan apresiasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TentangEvent;

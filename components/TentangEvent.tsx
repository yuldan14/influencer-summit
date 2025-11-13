'use client'
import React from "react";

const TentangEvent = () => {
  return (
    <div
    id="information"
    className="bg-white text-black px-4 sm:px-10 py-10 min-h-screen font-sans"> 
      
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

        .animate-text-left {
          animation: fadeInLeft 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-img-right {
          animation: fadeInRight 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-title {
          animation: fadeInUp 0.6s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-point-1 {
          animation: scaleIn 0.5s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-point-2 {
          animation: scaleIn 0.5s ease-out 0.7s forwards;
          opacity: 0;
        }

        .animate-point-3 {
          animation: scaleIn 0.5s ease-out 0.8s forwards;
          opacity: 0;
        }

        .animate-point-4 {
          animation: scaleIn 0.5s ease-out 0.9s forwards;
          opacity: 0;
        }
      `}</style>
      
      {/* ========================================================== */}
      {/* 1. BAGIAN TENTANG EVENT (Teks Kiri, Gambar Kanan di Desktop) */}
      {/* ========================================================== */}
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 mb-10">
        
        {/* Teks "Tentang Event" */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-3 animate-text-left">
          <h1 className="font-bold text-[20px] md:text-[50px] mt-2 md:mt-10 ">About Event</h1> 
          <p className="text-[14px] md:text-[18px]">
            Influencer Summit merupakan event yang mempertemukan para
            influencer, brand, media, dan pelaku industri digital untuk
            berjejaring, berbagi wawasan, dan membangun kolaborasi strategis.
          </p>
        </div>

        {/* Gambar */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end animate-img-right">
          <img
            src="/m.png"
            alt="Event Logo"
            className="max-w-[150px] sm:max-w-xs md:max-w-sm lg:max-w-md h-auto" 
          />
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. BAGIAN TUJUAN & MANFAAT (2 Kolom di Desktop, 2 Kolom Grid di Mobile) */}
      {/* ========================================================== */}
      <div className="mt-10 ">
        <h1 className="font-bold text-[20px] md:text-[50px] mb-6 text-center md:text-left animate-title">Goals and Benefits</h1>

        {/* Kontainer Poin: grid-cols-2 di mobile DAN desktop (2x2) */}
        <div className="grid grid-cols-2 gap-4 text-[14px] md:text-[18px]">
          {/* Poin 1 */}
          <div className="animate-point-1">
            <div className="flex">
              <span className="mr-1 md:mr-2 text-gray-800">•</span>
              <p>Memberdayakan kreator agar memiliki kapasitas, wawasan, dan
              mindset pertumbuhan dalam industri digital.</p>
            </div>
          </div>

          {/* Poin 2 */}
          <div className="animate-point-2">
            <div className="flex">
              <span className="mr-1 md:mr-2 text-gray-800">•</span>
              <p>Membuka peluang aktivasi dan eksposur brand di komunitas kreatif
              digital.</p>
            </div>
          </div>

          {/* Poin 3 */}
          <div className="animate-point-3">
            <div className="flex">
              <span className="mr-1 md:mr-2 text-gray-800">•</span>
              <p>Mendorong kolaborasi antara kreator, brand, dan komunitas untuk
              menciptakan dampak sosial dan ekonomi yang positif.</p>
            </div>
          </div>

          {/* Poin 4 */}
          <div className="animate-point-4">
            <div className="flex">
              <span className="mr-1 md:mr-2 text-gray-800">•</span>
              <p>Membangun ekonomi kreatif yang berkelanjutan melalui kegiatan
              edukasi, networking, dan apresiasi.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TentangEvent;
"use client";
import React from "react";
import Image from "next/image";

const HeroInf = () => {
  return (
    <div
      id="home"
      className="w-screen font-sans sm:py-16 pt-30 pb-10 bg-cover bg-center overflow-hidden -mt-15 flex-col flex gap-2 sm:gap-4 "
      style={{
        backgroundImage: "url('/bg-influencer.png')",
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

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-logo {
          animation: fadeInDown 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-badge-1 {
          animation: fadeIn 0.6s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-badge-2 {
          animation: fadeIn 0.6s ease-out 0.5s forwards;
          opacity: 0;
        }

        .animate-badge-3 {
          animation: scaleIn 0.6s ease-out 0.7s forwards;
          opacity: 0;
        }

        .animate-buttons {
          animation: fadeInUp 0.8s ease-out 0.9s forwards;
          opacity: 0;
        }
      `}</style>

      {/* Logo */}
      <div className="flex justify-center mt-10 sm:mt-40 animate-logo">
        <Image
          src="/influencer.png"
          alt="influencer"
          unoptimized
          width={10000}
          height={10000}
          className="w-50 h-auto md:w-120"
        />
      </div>

      {/* pengikut */}
      <div className="flex w-full justify-center animate-badge-1 ">
        <div className="relative inline-flex items-center justify-center rounded-full px-5 py-1 text-white font-medium mt-20 sm:mt-0">
          {/* border + background blur */}
          <div className="absolute inset-0 rounded-full p-px border border-white/20 bg-white/10 backdrop-blur-md"></div>

          {/* isi badge */}
          <div className="relative flex items-center gap-2 z-10">
            <Image
              src="/pengikut.png"
              alt="pengikut"
              width={100}
              height={100}
              className="w-4 h-4"
            />
            <span className="text-sm sm:text-lg">1000+ Influencer & KOL</span>
          </div>
        </div>
      </div>

      {/* Acara */}
      <div className="flex w-full justify-center py-0 sm:py-2 animate-badge-2">
        <div className="relative inline-flex items-center justify-center rounded-xl px-3 py-3 text-white font-medium">
          {/* border + background blur */}
          <div className="absolute inset-0 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md"></div>

          {/* isi badge */}
          <div className="font-sans text-sm md:text-base">
            <div className="relative flex items-center gap-2 z-10">
              <Image
                src="/date.png"
                alt="date"
                width={100}
                height={100}
                className="w-4 h-4"
              />
              <span className="text-sm sm:text-lg">Sabtu, 20 Desember 2025</span>
            </div>
            <div className="relative flex items-center gap-2 z-10">
              <Image
                src="/location.png"
                alt="location"
                width={100}
                height={100}
                className="w-4 h-4"
              />
              <span className="text-sm sm:text-lg">Graha Asia, Kota Tasikmalaya</span>
            </div>
          </div>
        </div>
      </div>

      {/* Susunan */}
      <div className="flex justify-center px-4 animate-badge-3">
        {/* Border gradasi */}
        <div className="inline-flex items-center justify-center rounded-full p-px bg-linear-to-b from-white to-[#037AFE]">
          {/* Isi dengan angular linear */}
          <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 rounded-full px-6 py-2 sm:px-14 sm:py-3 text-white font-medium bg-linear-to-r from-[#034A9C] via-[#FF002F] to-[#FEB704] text-[8px] sm:text-base">
            <span className="mx-0 sm:mx-2">Workshop</span>
            <span className="text-white/80">—</span>
            <span className="mx-0 sm:mx-2">Brand Creator Networking</span>
            <span className="text-white/80">—</span>
            <span className="mx-0 sm:mx-2">Gen Award</span>
            <span className="text-white/80">—</span>
            <span className="mx-0 sm:mx-2">Entertainment</span>
          </div>
        </div>
      </div>

      {/* proposal */}
      <div className="flex  flex-row  items-center justify-center gap-1 animate-buttons mt-5 md:mt-0">
        {/* Tombol kiri */}
        <div className="flex flex-row sm:flex-row justify-center gap-2 w-full sm:w-auto items-center">
          <a
            href="https://drive.google.com/file/d/1GVCQo163m-reFuEweio2FVqRAH_zKwSp/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-1 py-2 sm:px-14 sm:py-4 rounded-[15px] shadow-md transition-all duration-300 w-30 sm:w-auto cursor-pointer text-[10px] md:text-base ">
              Download Proposal
            </button>
          </a>
          <a
            href="https://wa.me/6281111018811"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-1 py-2 sm:px-14 sm:py-4 rounded-[15px] shadow-md transition-all duration-300 w-30 sm:w-auto cursor-pointer text-[10px] md:text-base">
              Hubungi Kami
            </button>
          </a>
        </div>

        {/* Tombol kanan (vertikal) */}
        <div className="flex flex-col  justify-center  gap-2   items-center w-50 sm:w-auto ">
          <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-2 sm:px-5 py-1 sm:py-0 rounded-[10px] shadow-md transition-all duration-300 w-30  sm:w-50   text-[8px] md:text-base">
            Daftar Brand
          </button>
          <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-2 sm:px-5 py-1 sm:py-0 rounded-[10px] shadow-md transition-all duration-300 w-30 sm:w-50  text-[8px] md:text-base">
            Daftar Influencer
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroInf;

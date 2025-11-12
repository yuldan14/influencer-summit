import React from "react";
import Image from "next/image";

const HeroInf = () => {
  return (
    <div
      id="home"
      className="w-screen h-187 bg-cover bg-center overflow-hidden -mt-15 flex-col flex gap-4 "
      style={{
        backgroundImage: "url('/bg-influencer.png')",
        backgroundColor: "#007AFF",
        backgroundBlendMode: "multiply",
      }}
    >
      {/* Logo */}
      <div className=" flex justify-center mt-40">
        <Image
          src="/influencer.png"
          alt="influencer"
          unoptimized
          width={10000}
          height={10000}
          className="w-70 h-auto md:w-120"
        />
      </div>
      {/* Followers */}
      <div className="flex w-full justify-center">
        <div className="relative inline-flex  items-center justify-center rounded-full px-5 py-1 text-white font-medium">
          {/* Gradient border */}
          <div className="absolute inset-0 rounded-xl  p-1 bg-transparent border backdrop-blur-sm">
            <div className="w-full h-full rounded-full bg-transparent" />{" "}
            {/* Page background color */}
          </div>

          {/* Badge content */}
          <div className="relative flex items-center gap-2 z-10">
            <Image
              src="/pengikut.png"
              alt="followers"
              width={100}
              height={100}
              className="w-4 h-4"
            />
            <span>1000+ Influencers & KOL</span>
          </div>
        </div>
      </div>
      {/* Event */}
      <div className="flex w-full justify-center py-2">
        <div className="relative inline-flex  items-center justify-center rounded-xl px-3 py-3 text-white font-medium">
          {/* Gradient border */}
          <div className="absolute inset-0 rounded-xl p-px bg-transparent backdrop-blur-sm border ">
            <div className="w-full h-full rounded-xl bg-transpaarent" />{" "}
            {/* Page background color */}
          </div>

          {/* Badge content */}
          <div className="font-sans">
            <div className="relative flex items-center gap-2 z-10">
              <Image
                src="/date.png"
                alt="date"
                width={100}
                height={100}
                className="w-4 h-4"
              />
              <span>Wednesday, December 17 2025</span>
            </div>
            <div className="relative flex items-center gap-2 z-10">
              <Image
                src="/location.png"
                alt="location"
                width={100}
                height={100}
                className="w-4 h-4"
              />
              <span>Graha Asia, Tasikmalaya City</span>
            </div>
          </div>
        </div>
      </div>
      {/* Program */}
      <div className="flex justify-center px-4 ">
        {/* Gradient border */}
        <div className="inline-flex items-center justify-center rounded-full p-px bg-linear-to-b from-white to-[#037AFE]">
          {/* Content with angular linear */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full px-6 py-2 sm:px-8 sm:py-3 text-white font-medium bg-linear-to-r from-[#034A9C] via-[#FF002F] to-[#FEB704] text-sm sm:text-base">
            <span className="mx-1 sm:mx-2">Workshop</span>
            <span className="text-white/80">—</span>
            <span className="mx-1 sm:mx-2">Brand Creator Networking</span>
            <span className="text-white/80">—</span>
            <span className="mx-1 sm:mx-2">Gen Award</span>
            <span className="text-white/80">—</span>
            <span className="mx-1 sm:mx-2">Entertainment</span>
          </div>
        </div>
      </div>
      {/* Proposal */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        {/* Left button */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto items-center">
          <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-6 py-3 sm:px-14 sm:py-4 rounded-[15px] shadow-md transition-all duration-300 w-60 sm:w-auto cursor-">
            Download Proposal
          </button>
          <a
            href="https://wa.me/6281111018811"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-6 py-3 sm:px-14 sm:py-4 rounded-[15px] shadow-md transition-all duration-300 w-60 sm:w-auto cursor-pointer">
              Contact Us
            </button>
          </a>
        </div>

        {/* Right button (vertical) */}
        <div className="flex sm:flex-col flex-row justify-center gap-2 w-60 sm:w-auto">
          <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-5 py-2 sm:py-0 rounded-[10px] shadow-md transition-all duration-300 w-60 sm:w-auto">
            Register Brand
          </button>
          <button className="bg-[#FF8C00] hover:bg-[#ff9f1a] text-white font-semibold px-5 py-2 sm:py-0 rounded-[10px] shadow-md transition-all duration-300 w-full sm:w-auto">
            Register Influencer
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroInf;

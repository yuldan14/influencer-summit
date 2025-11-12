import React from "react";

const TentangEvent = () => {
  return (
    <div
    id="information"
    className="bg-white text-black px-4 sm:px-10 py-10 min-h-screen font-sans"> 
      
      {/* ========================================================== */}
      {/* 1. ABOUT THE EVENT (Text Left, Image Right on Desktop) */}
      {/* ========================================================== */}
      {/* flex-col-reverse: On mobile, the Image (defined second) will be above the Text (defined first) */}
      {/* md:flex-row: On desktop, the order returns to normal (Text Left, Image Right) */}
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 mb-10">
        
        {/* Text "About the Event" (defined FIRST in the code) */}
        <div className="w-full md:w-1/2 flex flex-col gap-3">
          <h1 className="font-bold text-[32px] md:text-[50px] mt-2 md:mt-10">About the Event</h1> 
          <p className="text-[16px] md:text-[21px]">
            Influencer Summit is an event that brings together influencers, brands, media, and digital industry players to network, share insights, and build strategic collaborations.
          </p>
        </div>

        {/* Image (defined SECOND in the code) */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src="/m.png"
            alt="Event Logo"
            className="max-w-[150px] sm:max-w-xs md:max-w-sm lg:max-w-md h-auto" 
          />
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. GOALS & BENEFITS (2 Columns on Desktop, 2 Column Grid on Mobile) */}
      {/* ========================================================== */}
      <div className="mt-10">
        <h1 className="font-bold text-[32px] md:text-[50px] mb-6">Goals & Benefits</h1>

        {/* Container Points: grid-cols-2 on mobile, flex-row on desktop */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 md:flex md:flex-row justify-between text-[16px] md:text-[21px]">
          
          {/* Left Column */}
          <div className="col-span-1 w-full md:w-1/2 flex flex-col gap-4">
            <ul className="list-none space-y-4">
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Empowering creators to have the capacity, insights, and growth mindset in the digital industry.
              </li>
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Encouraging collaboration between creators, brands, and communities to create positive social and economic impacts.
              </li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="col-span-1 w-full md:w-1/2 flex flex-col gap-4">
            <ul className="list-none space-y-4">
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Opening activation and brand exposure opportunities in the digital creative community.
              </li>
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Building a sustainable creative economy through educational activities, networking, and appreciation.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TentangEvent;

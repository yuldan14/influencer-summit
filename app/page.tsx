"use client";
import { useState, useEffect, useRef } from "react";
import NavbarInf from "@/components/NavbarInf";
import HeroInf from "@/components/HeroInf";
import TentangEvent from "@/components/TentangEvent";
import Highlight from "@/components/Highlight";
import WhyMustJoin from "@/components/whyMustJoin";
import Rundown from "@/components/Rundown";
import RAB from "@/components/RAB";
import Sponsor from "@/components/Sponsor";
import Team from "@/components/Team";
import Support from "@/components/Support";
import Demografi from "@/components/Demografi";
import LoadingScreen from "@/components/loading";
import Exposure from "@/components/Exposure";

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="bg-[#007AFF] overflow-hidden">
      {/* Navbar Fixed */}
      <div className="fixed top-0 z-50 w-full">
        <NavbarInf heroRef={heroRef} />
      </div>

      {/* HERO Section with ref */}
      <div ref={heroRef}>
        <HeroInf />
      </div>

      <TentangEvent />
      <Highlight />
      <WhyMustJoin />
      <Exposure />
      <Demografi />
      <Rundown />
      <RAB />
      <Sponsor />
      <Team />
      <Support />
    </div>
  );
}

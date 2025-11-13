'use client'
import { useState, useEffect } from "react";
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
export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) return <LoadingScreen />
  return (
    <div className="bg-[#007AFF] overflow-hidden">
      <div className="fixed top-0 z-50">
        <NavbarInf/>
      </div>
      <div>
        <HeroInf/>
        <TentangEvent/>
        <Highlight/>
        <WhyMustJoin/>
        <Exposure/>
        <Demografi/>  
        <Rundown/>
        <RAB/>
        <Sponsor/>
        <Team/>
        <Support/>
      </div>
    </div>
  );
}

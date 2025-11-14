"use client";

import { motion, easeOut } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Custom hook untuk animasi counter
const useCounter = (end: number, isVisible: boolean, duration: number = 1.5) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, isVisible, duration]);

  return count;
};

export default function Exposure() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Animasi counter untuk setiap angka
  const attendeesCount = useCounter(1000, isVisible);
  const followerCount = useCounter(50, isVisible);
  const suaraCount = useCounter(745, isVisible);
  const terkiniCount = useCounter(106, isVisible);
  const rmolCount = useCounter(235, isVisible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative text-white py-8 sm:py-16 px-4 sm:px-6 md:px-10 overflow-hidden bg-[#004AAD]"
      style={{
        backgroundImage: "url('/highlight.png')",
        backgroundColor: "#007AFF",
        backgroundBlendMode: "multiply",
      }}
    >
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          National Exposure,
        </motion.h2>

        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-6 sm:mb-10"
          initial={{ opacity: 0, y: -10 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Local Impact
        </motion.h2>
        {/* Follower */}
        <motion.div
          className="grid grid-cols-[2fr_1fr_2fr] gap-0 mb-8 sm:mb-12 text-center text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Kiri */}
          <div className="flex  items-center justify-center w-full gap-4 sm:gap-10 ">
            <div className=" w-1/2 h-full flex items-center justify-end">
              <Image
                src="/hadirin.png"
                alt="KOL & Influencer"
                width={1000}
                height={1000}
                unoptimized
                className="w-50 h-auto md:w-25"
              />
            </div>
            <div className="flex flex-col text-left w-1/2">
              <p className="text-sm sm:text-lg md:text-xl font-semibold">
                Dihadiri
              </p>
              <h3 className="text-lg sm:text-3xl md:text-4xl font-extrabold">
                {attendeesCount.toLocaleString('id-ID')}+
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-200">
                KOL & Influencer
              </p>
            </div>
          </div>

          {/* Tengah */}
          <div className="flex justify-center items-center   ">
            <p className="text-sm sm:text-lg md:text-xl">dengan</p>
          </div>

          {/* Kanan */}
          <div className="flex flex-col items-center justify-center gap-1 ">
            <p className="text-sm sm:text-lg md:text-xl font-semibold">
              Total Follower Reach
            </p>
            <h3 className="text-lg sm:text-3xl md:text-4xl font-extrabold">
              {followerCount} Juta+
            </h3>
          </div>
        </motion.div>

        <motion.h4
          className="text-base sm:text-lg md:text-xl font-semibold mb-4 sm:mb-6"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Media Partner
        </motion.h4>

        <motion.div
          className="relative border-white/40 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 backdrop-blur-sm bg-white/5 max-w-6xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={
            isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
          }
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            className="grid grid-cols-1 gap-6 sm:gap-10"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            {[
              {
                name: "Suara.com",
                img: "/suara.png",
                desc: "Portal berita nasional yang menyajikan berbagai topik dan memiliki jangkauan pembaca nasional.",
                followers: suaraCount,
              },
              {
                name: "Terkini.id",
                img: "/terkini.png",
                desc: "Portal berita yang berfokus pada informasi terbaru dengan cakupan kuat di wilayah lokal, khususnya Makassar dan Sulawesi.",
                followers: terkiniCount,
              },
              {
                name: "RMOL.id",
                img: "/rmol.png",
                desc: "Portal berita nasional yang fokus menyajikan berita dan isu terkini di panggung politik, ekonomi, hukum, dan peristiwa nasional.",
                followers: rmolCount,
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center sm:items-start text-left"
                variants={itemVariants}
              >
                <div className="w-1/2">
                  <img
                    src={item.img}
                    alt={item.name}
                    width={150}
                    height={50}
                    className="mb-3"
                  />
                  <p className="text-xs sm:text-sm text-gray-200 mb-4 sm:mb-6 max-w-xs">
                    {item.desc}
                  </p>
                </div>
                <div className="w-1/2 flex  h-full flex-col items-center justify-start gap-2 text-gray-300 text-sm">
                  <div className="flex items-center gap-2">
                    <img
                      src="/instagram.png"
                      alt="instagram"
                      className="h-8 sm:h-10 w-auto"
                    />
                    <p className="text-2xl font-bold sm:text-3xl md:text-4xl">
                      {item.followers}K+
                    </p>
                  </div>
                  <p className="font-sans font-bold text-sm sm:text-base md:text-lg">
                    Followers Instagram
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
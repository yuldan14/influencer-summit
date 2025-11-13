"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Exposure() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Unobserve setelah terlihat agar animasi hanya sekali
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2, // Trigger when 20% of the section is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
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
        {/* Judul */}
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          Eksposur Nasional,
        </motion.h2>
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-6 sm:mb-10"
          initial={{ opacity: 0, y: -10 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Dampak Lokal
        </motion.h2>

        {/* Media Partner Title */}
        <motion.h4
          className="text-base sm:text-lg md:text-xl font-semibold mb-4 sm:mb-6"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Media Partner
        </motion.h4>

        {/* Kotak besar border putih transparan */}
        <motion.div
          className="relative border-white/40 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 backdrop-blur-sm bg-white/5 max-w-6xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={
            isVisible
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.95 }
          }
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            className="grid grid-cols-1 gap-6 sm:gap-10"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            {/* ===== Suara.com ===== */}
            <motion.div
              className="flex items-center sm:items-start text-center sm:text-left"
              variants={itemVariants}
            >
              <div className="w-1/2">
                <img
                  src="/suara.png"
                  alt="suara.com"
                  width={150}
                  height={50}
                  className="mb-3"
                />
                <p className="text-xs sm:text-sm text-gray-200 mb-4 sm:mb-6 max-w-xs">
                  Portal berita nasional yang menyajikan berbagai topik dan
                  memiliki jangkauan pembaca nasional.
                </p>
              </div>
              <div className="w-1/2 flex flex-col items-center justify-center gap-2 text-gray-300 text-sm">
                <div className="flex">
                  <img
                    src="/instagram.png"
                    alt="instagram"
                    width={10000}
                    height={10000}
                    className="h-8 sm:h-10 w-auto"
                  />
                  <p className="text-2xl sm:text-3xl md:text-4xl">745K+ </p>
                </div>
                <div>
                  <p className="font-sans font-bold text-sm sm:text-base md:text-lg">
                    Followers Instagram
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ===== Terkini.id ===== */}
            <motion.div
              className="flex items-center sm:items-start text-center sm:text-left"
              variants={itemVariants}
            >
              <div className="w-1/2">
                <img
                  src="/terkini.png"
                  alt="terkini.id"
                  width={150}
                  height={50}
                  className="mb-3"
                />
                <p className="text-xs sm:text-sm text-gray-200 mb-4 sm:mb-6 max-w-xs">
                  Portal berita yang berfokus pada informasi terbaru dengan
                  cakupan kuat di wilayah lokal, khususnya Makassar dan
                  Sulawesi.
                </p>
              </div>
              <div className="w-1/2 flex flex-col items-center justify-center gap-2 text-gray-300 text-sm">
                <div className="flex">
                  <img
                    src="/instagram.png"
                    alt="instagram"
                    width={10000}
                    height={10000}
                    className="h-8 sm:h-10 w-auto"
                  />
                  <p className="text-2xl sm:text-3xl md:text-4xl">106K+ </p>
                </div>
                <div>
                  <p className="font-sans font-bold text-sm sm:text-base md:text-lg">
                    Followers Instagram
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ===== RMOL.id ===== */}
            <motion.div
              className="flex items-center sm:items-start text-center sm:text-left"
              variants={itemVariants}
            >
              <div className="w-1/2">
                <img
                  src="/rmol.png"
                  alt="rmol.id"
                  width={150}
                  height={50}
                  className="mb-3"
                />
                <p className="text-xs sm:text-sm text-gray-200 mb-4 sm:mb-6 max-w-xs">
                  Portal berita nasional yang fokus menyajikan berita dan isu
                  terkini di panggung politik, ekonomi, hukum, dan peristiwa
                  nasional. RMOL menegaskan komitmennya untuk menyajikan berita
                  yang akurat dan anti-hoax.
                </p>
              </div>
              <div className="w-1/2 flex flex-col items-center justify-center gap-2 text-gray-300 text-sm">
                <div className="flex">
                  <img
                    src="/instagram.png"
                    alt="instagram"
                    width={10000}
                    height={10000}
                    className="h-8 sm:h-10 w-auto"
                  />
                  <p className="text-2xl sm:text-3xl md:text-4xl">235K+ </p>
                </div>
                <div>
                  <p className="font-sans font-bold text-sm sm:text-base md:text-lg">
                    Followers Instagram
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
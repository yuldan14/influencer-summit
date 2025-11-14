"use client";
import { motion } from "framer-motion";

export default function Rundown() {
  const schedule = [
    { time: "13.00 - 14.00", activity: "Registrasi & Pre-Event Networking" },
    { time: "14.00 - 15.00", activity: "Opening Multimedia & Welcoming Speech" },
    { time: "15.00 - 16.30", activity: "Sustainable Creator Economy: Growth Through Innovation & Collaboration" },
    { time: "16.30 - 18.00", activity: "Workshop: Empowering the Creator Mindset" },
    { time: "18.00 - 19.30", activity: "Coffee & Networking Session" },
    { time: "19.30 - 20.00", activity: "Conference" },
    { time: "20.00 - 23.00", activity: "GEN AWARD 2025" },
    { time: "23.00", activity: "Closing Celebration" },
  ];

  return (
    <div
      className="font-sans w-screen bg-cover bg-center overflow-hidden flex flex-col items-center z-1 justify-center px-6 sm:py-16 py-8"
      style={{
        backgroundImage: "url('/bg-rd.png')",
        backgroundColor: "#007AFF",
        backgroundBlendMode: "multiply",
      }}
    >
      {/* Judul */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-xl sm:text-4xl font-bold mb-5 sm:mb-10 text-center text-white drop-shadow-lg"
      >
        Event Schedule <br />
        <span className="text-white">Influencer Summit 2025</span>
      </motion.h2>

      {/* Container Rundown */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full max-w-4xl bg-[#000000]/60 backdrop-blur-md border border-[#FF8C00]/50 rounded-2xl overflow-hidden shadow-xl"
      >
        {/* Header */}
        <div className="grid grid-cols-2 text-center bg-[#FF8C00] font-semibold text-sm sm:text-xl text-white">
          <div className="py-1 sm:py-3 border-r border-white/30">Waktu</div>
          <div className="py-1 sm:py-3">Kegiatan</div>
        </div>

        {/* Isi */}
        <div className="divide-y font-sans divide-white/20">
          {schedule.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="grid grid-cols-2 text-[11px] sm:text-base md:text-lg text-center text-white"
            >
              <div className="py-2 sm:py-4 border-r border-white/10 font-medium text-white">
                {item.time}
              </div>
              <div className="font-sans py-2 sm:py-4 px-3">{item.activity}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

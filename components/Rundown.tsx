"use client";
import { motion } from "framer-motion";

export default function Rundown() {
    const schedule = [
        { time: "15.00 - 16.00", activity: "Registration & Pre-Event Networking" },
        { time: "16.00 - 16.10", activity: "Opening Multimedia & Welcoming Speech" },
        { time: "16.10 - 16.30", activity: "Opening Remarks & Keynote Session: Empowering Growth, Creating Impact" },
        { time: "16.30 - 18.00", activity: "Workshop: Empowering the Creator Mindset" },
        { time: "18.00 - 18.45", activity: "Coffee & Networking Session" },
        { time: "18.45 - 19.45", activity: "Brand-Creator Networking Session" },
        { time: "19.45 - 20.30", activity: "GEN AWARD 2025" },
        { time: "20.30 - 21.00", activity: "Entertainment & Closing Celebration" },
    ];

    return (
        <div
            className="w-screen min-h-screen bg-cover bg-center overflow-hidden flex flex-col items-center z-1 justify-center px-6 py-16"
            style={{
                backgroundImage: "url('/bg-rd.png')",
                backgroundColor: "#007AFF",
                backgroundBlendMode: "multiply",
            }}
        >
            <motion.h2
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-3xl sm:text-4xl font-bold mb-10 text-center text-white drop-shadow-lg"
            >
                Event Agenda <br />
                <span className="text-white">Influencer Summit 2025</span>
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="w-full max-w-4xl bg-[#000000]/60 backdrop-blur-md border border-[#FF8C00]/50 rounded-2xl overflow-hidden shadow-xl"
            >
                <div className="grid grid-cols-2 text-center bg-[#FF8C00] font-semibold text-lg sm:text-xl text-white">
                    <div className="py-3 border-r border-white/30">Time</div>
                    <div className="py-3">Activity</div>
                </div>

                <div className="divide-y divide-white/20">
                    {schedule.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="grid grid-cols-2 text-sm sm:text-base md:text-lg text-center text-white"
                        >
                            <div className="py-4 border-r border-white/10 font-medium text-white">
                                {item.time}
                            </div>
                            <div className="py-4 px-3">{item.activity}</div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

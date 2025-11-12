"use client";
import { Package, Building2, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function RAB() {
    return (
        <section className="min-h-screen w-full bg-linear-to-b from-white to-gray-100 flex flex-col items-center py-16 px-6">
            {/* Title */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl font-bold mb-10 text-center text-gray-800"
            >
                Budget Plan
            </motion.h2>
                
            {/* Top Section */}
            <div className="w-full max-w-5xl flex flex-col items-center gap-8">
                {/* Material Expenses */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full bg-gray-100 shadow-md rounded-2xl p-6 border border-gray-200"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <Package size={28} className="text-black" />
                        <h3 className="text-xl font-semibold text-gray-800">Material Expenses</h3>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 text-gray-700 text-sm sm:text-base">
                        <span>Stage Backdrop</span><span className="col-span-2 text-right">Rp 10.000.000</span>
                        <span>Gate / Photo</span><span className="col-span-2 text-right">Rp 1.500.000</span>
                        <span>Branding Booth</span><span className="col-span-2 text-right">Rp 2.250.000</span>
                        <span>VIP Consumption</span><span className="col-span-2 text-right">Rp 3.325.000</span>
                        <span>Snack Box</span><span className="col-span-2 text-right">Rp 6.000.000</span>
                        <span>Lunch Box</span><span className="col-span-2 text-right">Rp 22.500.000</span>
                        <span>Office Supplies</span><span className="col-span-2 text-right">Rp 750.000</span>
                        <span>Crew Transportation</span><span className="col-span-2 text-right">Rp 1.500.000</span>
                        <span>Crew Fee</span><span className="col-span-2 text-right">Rp 10.000.000</span>
                        <span>Plaque</span><span className="col-span-2 text-right">Rp 3.375.000</span>
                    </div>

                    <div className="flex justify-end mt-4 font-semibold text-gray-900">
                        Rp 61.200.000
                    </div>
                </motion.div>

                {/* Two Columns */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Rental Expenses */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-gray-100 shadow-md rounded-2xl p-6 border border-gray-200"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Building2 size={28} className="text-black" />
                            <h3 className="text-lg font-semibold text-gray-800">Rental Expenses</h3>
                        </div>
                        <ul className="text-gray-700 space-y-1 text-sm sm:text-base">
                            <li>Venue Rental (Full Day)</li>
                            <li>Sound System + Mixer</li>
                            <li>Lighting System</li>
                            <li>Live Streaming</li>
                            <li>Digital Ads / Advertising</li>
                            <li>Media</li>
                            <li>Publication & Documentation</li>
                        </ul>
                        <div className="flex justify-end mt-4 font-semibold text-gray-900">
                            Rp 50.200.000
                        </div>
                    </motion.div>

                    {/* Professional Services */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-gray-100 shadow-md rounded-2xl p-6 border border-gray-200"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Users size={28} className="text-black" />
                            <h3 className="text-lg font-semibold text-gray-800">Professional Services</h3>
                        </div>
                        <ul className="text-gray-700 space-y-1 text-sm sm:text-base">
                            <li>Host / MC</li>
                            <li>Speaker</li>
                            <li>Moderator</li>
                            <li>Local Musician</li>
                            <li>Performance</li>
                            <li>License Officer</li>
                        </ul>
                        <div className="flex justify-end mt-4 font-semibold text-gray-900">
                            Rp 34.500.000
                        </div>
                    </motion.div>
                </div>

                {/* Total Budget */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="bg-[#2F2CF2] text-white rounded-2xl px-6 py-4 shadow-lg text-center mt-6"
                >
                    <p className="text-sm sm:text-base font-medium">
                        Total Overall Budget
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold">Rp 145.900.000</p>
                </motion.div>
            </div>
        </section>
    );
}

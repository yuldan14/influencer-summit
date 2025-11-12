"use client";
import React from "react";

const Sponsor = () => {
    return (
        <div
            className="w-screen min-h-screen bg-cover bg-center flex flex-col items-center justify-center py-20"
            style={{
                backgroundImage: "url('/bg-sponsor.png')",
                backgroundColor: "#007AFF",
                backgroundBlendMode: "multiply",
            }}
        >
            <h1 className="text-white text-4xl font-bold mb-12 text-center drop-shadow-lg">
                Sponsorship Packages
            </h1>

            <div className="flex flex-col gap-8 w-full max-w-6xl px-6">
                {/* DIAMOND */}
                <div className="border border-cyan-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="order-1 md:order-0">
                            <h2 className="text-2xl font-bold text-white mb-2">DIAMOND</h2>
                        </div>
                        <div className="hidden md:block" />
                        <div className="order-2 md:order-0">
                            <p className="text-xl font-bold text-white mb-2">
                                Rp 70.000.000+
                            </p>
                        </div>
                        <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                <li>Brand name featured in event title</li>
                                <li>Logo on all publication media</li>
                                <li>Exclusive branding on main stage</li>
                                <li>Premium booth (strategic location)</li>
                                <li>1 talk session / speaker slot</li>
                            </ul>
                            <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                <li>Mention in media publications</li>
                                <li>15 KOL endorsements for brand</li>
                                <li>Special award ceremony for brand</li>
                                <li>Brand advertisement slide during breaks</li>
                                <li>Exclusive documentary video for brand</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* GOLD */}
                <div className="border border-yellow-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="order-1 md:order-0">
                            <h2 className="text-2xl font-bold text-white mb-2">GOLD</h2>
                        </div>
                        <div className="hidden md:block" />
                        <div className="order-2 md:order-0">
                            <p className="text-xl font-bold text-white mb-2">
                                Rp 30.000.000+
                            </p>
                        </div>
                        <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                <li>Logo on publication media</li>
                                <li>Strategic booth location</li>
                                <li>Social media mention</li>
                                <li>Brand advertisement slide during breaks</li>
                            </ul>
                            <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                <li>Business matching access</li>
                                <li>1 promotion slot / brand video during event</li>
                                <li>10 KOL endorsements for brand</li>
                                <li>Mention during event</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* SILVER & BRONZE */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* SILVER */}
                    <div className="border border-gray-300 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="order-1 md:order-0">
                                <h2 className="text-2xl font-bold text-white mb-2">SILVER</h2>
                            </div>
                            <div className="hidden md:block" />
                            <div className="order-2 md:order-0">
                                <p className="text-xl font-bold text-gray-300 mb-2">
                                    Rp 15.000.000+
                                </p>
                            </div>
                            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                    <li>Logo on publication media</li>
                                    <li>Standard booth</li>
                                    <li>5 KOL endorsements for brand</li>
                                    <li>Social media mention</li>
                                </ul>
                                <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                    <li>Brand advertisement slide during breaks</li>
                                    <li>Business matching access</li>
                                    <li>MC mention</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* BRONZE */}
                    <div className="border border-orange-400 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="order-1 md:order-0">
                                <h2 className="text-2xl font-bold text-white mb-2">BRONZE</h2>
                            </div>
                            <div className="hidden md:block" />
                            <div className="order-2 md:order-0">
                                <p className="text-xl font-bold text-white mb-2">
                                    Rp 5.000.000+
                                </p>
                            </div>
                            <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                    <li>Logo on publication media</li>
                                    <li>3 KOL endorsements for brand</li>
                                    <li>Social media mention</li>
                                </ul>
                                <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                    <li>MC mention</li>
                                    <li>Brand advertisement slide during breaks</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CO-SPONSOR */}
                <div className="border border-pink-500 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="order-1 md:order-0">
                            <h2 className="text-2xl font-bold text-white mb-2">
                                CO-SPONSOR
                            </h2>
                        </div>
                        <div className="hidden md:block" />
                        <div className="order-2 md:order-0">
                            <p className="text-xl font-bold text-white mb-2">
                                Rp 3.000.000+
                            </p>
                        </div>
                        <div className="order-3 md:order-0 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                <li>Logo in supporting sponsor publications</li>
                                <li>1 KOL endorsement for brand</li>
                            </ul>
                            <ul className="list-disc list-inside text-white/90 space-y-1 text-sm">
                                <li>Brand advertisement slide during breaks</li>
                                <li>MC mention</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sponsor;

"use client";
import { Package, Building2, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function RAB() {
  return (
    <section className="min-h-screen w-full bg-linear-to-b from-white to-gray-100 flex flex-col items-center py-16 px-6">
      {/* Judul */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold mb-10 text-center text-gray-800"
      >
        Budget Plan
      </motion.h2>

      {/* Bagian Atas */}
      <div className="w-full max-w-5xl flex flex-col items-center gap-8">
        {/* Biaya Material */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full bg-gray-100 shadow-md rounded-2xl p-6 border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <Package size={28} className="text-black" />
            <h3 className="text-xl font-semibold text-gray-800">
              Belanja Sewa
            </h3>
          </div>

          {/* List Items */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 text-gray-700 text-sm sm:text-base">
            <span className="font-bold">Description</span>
            <span className="font-bold text-center hidden sm:block">Quantity</span>
            <span className="text-right font-bold">Total</span>

            <span>Stage Event</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp15.000.000</span>

            <span>Photo Booth</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp4.500.000</span>

            <span>Video Booth 360</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp5.500.000</span>

            <span>Booth Branding R8</span>
            <span className="text-center hidden sm:block">50 Unit</span>
            <span className="text-right">Rp50.000.000</span>

            <span>Videotron LED</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp48.000.000</span>

            <span>Sewa Venue Fullday</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp200.000.000</span>

            <span>Sound System + Mixer</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp10.500.000</span>

            <span>Lighting System</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp17.000.000</span>

            <span>Iklan Digital / Ads</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp7.000.000</span>

            <span>Genset</span>
            <span className="text-center hidden sm:block">Package</span>
            <span className="text-right">Rp4.000.000</span>
          </div>

          {/* Total */}
          <div className="flex justify-end mt-4 font-semibold text-gray-900">
            Rp 361.500.000
          </div>
        </motion.div>

        {/* Dua Kolom */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Belanja Bahan */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-100 shadow-md rounded-2xl p-6 border border-gray-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg">
                <Building2 size={24} className="text-black" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Belanja Bahan
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-y-1 text-gray-700 text-sm sm:text-base">
              <span className="font-semibold">Description</span>
              <span className="font-semibold text-center">Quantity</span>
              <span className="font-semibold text-right">Total</span>

              <span>Konsumsi VIP</span>
              <span className="text-center">50 Pax</span>
              <span className="text-right">Rp10.000.000</span>

              <span>Snack Box</span>
              <span className="text-center">1000 Pax</span>
              <span className="text-right">Rp20.000.000</span>

              <span>Lunch Box</span>
              <span className="text-center">1000 Pax</span>
              <span className="text-right">Rp100.000.000</span>

              <span>ATK</span>
              <span className="text-center">Package</span>
              <span className="text-right">Rp3.500.000</span>

              <span>Transport Crew</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp2.000.000</span>

              <span>Crew Fee</span>
              <span className="text-center">Crew Fee</span>
              <span className="text-right">Rp30.000.000</span>

              <span>Plakat</span>
              <span className="text-center">25 Pcs</span>
              <span className="text-right">Rp50.000.000</span>
            </div>

            <div className="flex justify-end mt-4 font-semibold text-gray-900">
              Rp215.000.000
            </div>
          </motion.div>

          {/* Belanja Jasa Profesi */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-100 shadow-md rounded-2xl p-6 border border-gray-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className=" p-2 rounded-lg">
                <Users size={24} className="text-black" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Belanja Jasa Profesi
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-y-1 text-gray-700 text-sm sm:text-base">
              <span className="font-semibold">Description</span>
              <span className="font-semibold text-center">Quantity</span>
              <span className="font-semibold text-right">Total</span>

              <span>Host / MC</span>
              <span className="text-center">2 Person</span>
              <span className="text-right">Rp5.000.000</span>

              <span>Speaker</span>
              <span className="text-center">2 Person</span>
              <span className="text-right">Rp100.000.000</span>

              <span>Moderator</span>
              <span className="text-center">2 Person</span>
              <span className="text-right">Rp30.000.000</span>

              <span>Musisi Lokal</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp60.000.000</span>

              <span>Performance</span>
              <span className="text-center">2 Team</span>
              <span className="text-right">Rp10.000.000</span>

              <span>License Officer</span>
              <span className="text-center">4 Person</span>
              <span className="text-right">Rp4.000.000</span>

              <span>Media</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp3.500.000</span>

              <span>Publikasi & Dokumentasi</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp5.000.000</span>

              <span>Live Streaming</span>
              <span className="text-center">Team</span>
              <span className="text-right">Rp4.500.000</span>
            </div>

            <div className="flex justify-end mt-4 font-semibold text-gray-900">
              Rp222.000.000
            </div>
          </motion.div>
        </div>

        {/* Total Anggaran */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-[#2F2CF2] text-white rounded-2xl px-6 py-4 shadow-lg text-center mt-6"
        >
          <p className="text-sm sm:text-base font-medium">
            Total Anggaran Keseluruhan
          </p>
          <p className="text-2xl sm:text-3xl font-bold">Rp 799.000.000</p>
        </motion.div>
      </div>
    </section>
  );
}

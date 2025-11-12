"use client";
import React from "react";
import Image from "next/image";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const Demografi = () => {
  const genderData = [
    { name: "Laki-laki", value: 45 },
    { name: "Perempuan", value: 55 },
  ];
  const COLORS = ["#00B4D8", "#FF2E63"];

  return (
    <div className="bg-[#004AAD] w-full min-h-screen text-white">
      {/* Judul */}
      <div className="w-full flex justify-center pt-20 px-4">
        <p className="text-3xl md:text-5xl font-bold text-center">
          User Demographic of GCH Ecosystem
        </p>
      </div>

      {/* Peta Indonesia */}
      <div className="w-full flex justify-center mt-12 px-4">
        <Image
          src="/indonesia.png"
          alt="indonesia"
          width={8000}
          height={8000}
          unoptimized
          className="w-full max-w-[500px] md:max-w-[800px] h-auto"
        />
      </div>

      {/* Konten Utama */}
      {/* Konten Utama */}
      <div className="w-full flex justify-center ml-7 md:ml-20">
        <div className="w-full sm:w-10/12 grid grid-cols-2 items-center justify-center mt-6 md:mt-0 ">
          {/* Kiri - Generasi */}
          <div className="text-[10px] sm:text-sm md:text-base ">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-3 sm:mb-4">
              Generasi Tahun Lahir
            </h2>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between">
                <span>
                  <strong>GEN X</strong>{" "}
                  <span className="opacity-80">(1961–1980)</span>
                </span>
                <span>5%</span>
              </div>
              <div className="flex justify-between">
                <span>
                  <strong>Millenial</strong>{" "}
                  <span className="opacity-80">(1981–1995)</span>
                </span>
                <span>40%</span>
              </div>
              <div className="flex justify-between">
                <span>
                  <strong>GEN Z</strong>{" "}
                  <span className="opacity-80">(1996–2010)</span>
                </span>
                <span>45%</span>
              </div>
              <div className="flex justify-between">
                <span>
                  <strong>GEN Alpha</strong>{" "}
                  <span className="opacity-80">(2010–2024)</span>
                </span>
                <span>10%</span>
              </div>
            </div>
          </div>

          {/* Kanan - Gender */}
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 ">
            {/* Laki-laki */}
            <div className="flex items-center gap-1 sm:gap-2 relative top-10 sm:top-10 md:top-10 text-[10px] sm:text-sm md:text-xl">
              <span>Laki-laki</span>
              <span className="font-semibold">45%</span>
            </div>

            {/* Pie Chart */}
            <div className="w-50 h-50 sm:w-[120px] sm:h-[120px] md:w-[250px] md:h-[250px] lg:w-[400px] lg:h-[400px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius="40%"
                    outerRadius="60%"
                    startAngle={90}
                    endAngle={450}
                    dataKey="value"
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Perempuan */}
            <div className="flex items-center gap-1 sm:gap-2 relative bottom-10 sm:bottom-10 md:bottom-10 text-[10px] sm:text-sm md:text-xl">
              <span>Perempuan</span>
              <span className="font-semibold">55%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demografi;

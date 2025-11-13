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
    <div className="bg-[#004AAD] w-full  text-white">
      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes drawPie {
          from {
            opacity: 0;
            transform: scale(0.5) rotate(-180deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        .animate-title {
          animation: fadeInDown 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-map {
          animation: scaleIn 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-generation {
          animation: fadeInLeft 0.8s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-gen-item-1 {
          animation: fadeInLeft 0.5s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-gen-item-2 {
          animation: fadeInLeft 0.5s ease-out 0.7s forwards;
          opacity: 0;
        }

        .animate-gen-item-3 {
          animation: fadeInLeft 0.5s ease-out 0.8s forwards;
          opacity: 0;
        }

        .animate-gen-item-4 {
          animation: fadeInLeft 0.5s ease-out 0.9s forwards;
          opacity: 0;
        }

        .animate-male-label {
          animation: fadeInUp 0.6s ease-out 1s forwards;
          opacity: 0;
        }

        .animate-pie-chart {
          animation: drawPie 1s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-female-label {
          animation: fadeInUp 0.6s ease-out 1.1s forwards;
          opacity: 0;
        }

        /* Remove outline from pie chart */
        .recharts-pie-sector {
          outline: none !important;
        }

        .recharts-pie-sector:focus {
          outline: none !important;
        }

        .recharts-pie:focus {
          outline: none !important;
        }

        .recharts-surface:focus {
          outline: none !important;
        }

        .recharts-wrapper:focus {
          outline: none !important;
        }

        .recharts-pie path {
          outline: none !important;
        }

        .recharts-pie path:focus {
          outline: none !important;
        }

        * {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>

      {/* Judul */}
      <div className="w-full flex justify-center pt-20 px-4 animate-title">
        <p className="text-3xl md:text-5xl font-bold text-center">
          User Demographic of GCH Ecosystem
        </p>
      </div>

      {/* Peta Indonesia */}
      <div className="w-full flex justify-center mt-12 px-4 animate-map">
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
      <div className="w-full flex justify-center ml-7 md:ml-20">
        <div className="w-full sm:w-10/12 grid grid-cols-2 items-center justify-center mt-6 md:mt-0 ">
          {/* Kiri - Generasi */}
          <div className="text-[10px] sm:text-sm md:text-base ">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-3 sm:mb-4 animate-generation">
              Generasi Tahun Lahir
            </h2>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between animate-gen-item-1">
                <span>
                  <strong>GEN X</strong>{" "}
                  <span className="opacity-80">(1961–1980)</span>
                </span>
                <span>5%</span>
              </div>
              <div className="flex justify-between animate-gen-item-2">
                <span>
                  <strong>Millenial</strong>{" "}
                  <span className="opacity-80">(1981–1995)</span>
                </span>
                <span>40%</span>
              </div>
              <div className="flex justify-between animate-gen-item-3">
                <span>
                  <strong>GEN Z</strong>{" "}
                  <span className="opacity-80">(1996–2010)</span>
                </span>
                <span>45%</span>
              </div>
              <div className="flex justify-between animate-gen-item-4">
                <span>
                  <strong>GEN Alpha</strong>{" "}
                  <span className="opacity-80">(2010–2024)</span>
                </span>
                <span>10%</span>
              </div>
            </div>
          </div>

          {/* Kanan - Gender */}
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 outline-0" style={{ outline: 'none' }}>
            {/* Laki-laki */}
            <div className="flex items-center gap-1 sm:gap-2 relative top-10 sm:top-10 md:top-10 text-[10px] sm:text-sm md:text-xl animate-male-label">
              <span>Laki-laki</span>
              <span className="font-semibold">45%</span>
            </div>

            {/* Pie Chart */}
            <div className="w-50 h-50 sm:w-[120px] sm:h-[120px] md:w-[250px] md:h-[250px] lg:w-[400px] lg:h-[400px] animate-pie-chart " style={{ outline: 'none' }}>
              <ResponsiveContainer style={{ outline: 'none' }}>
                <PieChart style={{ outline: 'none' }}>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius="40%"
                    outerRadius="60%"
                    startAngle={90}
                    endAngle={450}
                    dataKey="value"
                    style={{ outline: 'none' }}
                  >
                    {genderData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index]}
                        style={{ outline: 'none' }}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Perempuan */}
            <div className="flex items-center gap-1 sm:gap-2 relative bottom-10 sm:bottom-10 md:bottom-10 text-[10px] sm:text-sm md:text-xl animate-female-label">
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
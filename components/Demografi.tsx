"use client";
import React, { useEffect, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const Demografi = () => {
  const genderData = [
    { name: "Laki-laki", value: 45 },
    { name: "Perempuan", value: 55 },
  ];
  const COLORS = ["#00B4D8", "#FF2E63"];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (!sectionRef.current) return () => observer.disconnect();

    const elements = sectionRef.current.querySelectorAll(".animate-on-scroll");
    elements.forEach((el: Element) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="bg-white w-full font-sans text-black overflow-hidden relative"
    >
      <style jsx>{`
        /* ============ KEYFRAMES ============ */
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

        @keyframes rotateIn {
          from {
            opacity: 0;
            transform: scale(0.5) rotate(-45deg);
          }
          to {
            opacity: 0.8;
            transform: scale(1) rotate(0deg);
          }
        }

        /* ============ DASAR (sebelum terlihat) ============ */
        .animate-on-scroll {
          opacity: 0;
        }

        /* ============ SAAT TERLIHAT (AKTIF) ============ */
        .animate-on-scroll.animate-visible.animate-title {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        .animate-on-scroll.animate-visible.animate-map {
          animation: scaleIn 0.8s ease-out 0.2s forwards;
        }

        .animate-on-scroll.animate-visible.animate-generation {
          animation: fadeInLeft 0.8s ease-out 0.4s forwards;
        }

        .animate-on-scroll.animate-visible.animate-gen-item-1 {
          animation: fadeInLeft 0.5s ease-out 0.6s forwards;
        }

        .animate-on-scroll.animate-visible.animate-gen-item-2 {
          animation: fadeInLeft 0.5s ease-out 0.7s forwards;
        }

        .animate-on-scroll.animate-visible.animate-gen-item-3 {
          animation: fadeInLeft 0.5s ease-out 0.8s forwards;
        }

        .animate-on-scroll.animate-visible.animate-gen-item-4 {
          animation: fadeInLeft 0.5s ease-out 0.9s forwards;
        }

        .animate-on-scroll.animate-visible.animate-male-label {
          animation: fadeInUp 0.6s ease-out 1s forwards;
        }

        .animate-on-scroll.animate-visible.animate-pie-chart {
          animation: drawPie 1s ease-out 0.6s forwards;
        }

        .animate-on-scroll.animate-visible.animate-female-label {
          animation: fadeInUp 0.6s ease-out 1.1s forwards;
        }

        .animate-on-scroll.animate-visible.animate-star-top {
          animation: rotateIn 1s ease-out 0.3s forwards;
        }

        .animate-on-scroll.animate-visible.animate-star-bottom {
          animation: rotateIn 1s ease-out 0.5s forwards;
        }

        /* Hilangkan outline di PieChart (Recharts) */
        .recharts-pie-sector,
        .recharts-pie-sector:focus,
        .recharts-pie path,
        .recharts-pie path:focus,
        .recharts-wrapper:focus {
          outline: none !important;
        }
        * {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>

      {/* Star Decorations */}
      <img
        src="/Star 3.png"
        alt="Decorative Corner Graphic"
        className="absolute -top-20 right-0 w-40 md:w-60 h-auto opacity-80 pointer-events-none animate-on-scroll animate-star-top"
      />
      <img
        src="/Star 3.png"
        alt="Decorative Corner Graphic"
        className="absolute -bottom-32 -left-16 md:-bottom-30 md:-left-20 w-40 md:w-60 h-auto opacity-80 pointer-events-none animate-on-scroll animate-star-bottom"
        style={{ transform: "rotate(150deg)" }}
      />

      {/* Judul */}
      <div className="w-full flex justify-center pt-10 sm:pt-20 px-4 animate-on-scroll animate-title">
        <p className="text-xl md:text-5xl font-bold text-center">
          User Demographic of GCH Ecosystem
        </p>
      </div>

      {/* Peta Indonesia */}
      <div className="w-full flex justify-center mt-12 px-4 animate-on-scroll animate-map">
        <img
          src="/indonesia.png"
          alt="indonesia"
          className="w-full max-w-[500px] md:max-w-[800px] h-auto"
        />
      </div>

      {/* Konten Utama */}
      <div className="w-full flex justify-center ml-7 md:ml-20">
        <div className="w-full sm:w-10/12 grid grid-cols-2 items-center justify-center mt-6 md:mt-0">
          {/* Kiri - Generasi */}
          <div className="text-[10px] sm:text-sm md:text-base">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-3 sm:mb-4 animate-on-scroll animate-generation">
              Generasi Tahun Lahir
            </h2>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between animate-on-scroll animate-gen-item-1">
                <span>
                  <strong>GEN X</strong>{" "}
                  <span className="opacity-80">(1961–1980)</span>
                </span>
                <span>5%</span>
              </div>
              <div className="flex justify-between animate-on-scroll animate-gen-item-2">
                <span>
                  <strong>Millenial</strong>{" "}
                  <span className="opacity-80">(1981–1995)</span>
                </span>
                <span>40%</span>
              </div>
              <div className="flex justify-between animate-on-scroll animate-gen-item-3">
                <span>
                  <strong>GEN Z</strong>{" "}
                  <span className="opacity-80">(1996–2010)</span>
                </span>
                <span>45%</span>
              </div>
              <div className="flex justify-between animate-on-scroll animate-gen-item-4">
                <span>
                  <strong>GEN Alpha</strong>{" "}
                  <span className="opacity-80">(2010–2024)</span>
                </span>
                <span>10%</span>
              </div>
            </div>
          </div>
          {/* Kanan - Gender */}
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 outline-0">
            {/* Laki-laki */}
            <div className="flex items-center gap-1 sm:gap-2 relative top-10 text-[10px] sm:text-sm md:text-xl animate-on-scroll animate-male-label">
              <span>Laki-laki</span>
              <span className="font-semibold">45%</span>
            </div>

            {/* Pie Chart */}
            <div className="w-50 h-50 sm:w-[120px] sm:h-[120px] md:w-[250px] md:h-[250px] lg:w-[400px] lg:h-[400px] animate-on-scroll animate-pie-chart">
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
            <div className="flex items-center gap-1 sm:gap-2 relative bottom-10 text-[10px] sm:text-sm md:text-xl animate-on-scroll animate-female-label">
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
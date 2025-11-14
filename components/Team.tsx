"use client";
import React, { useRef, useState, useEffect } from "react";

const Team = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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

  const steeringCommittee = [
    {
      name: "Usama Ahmad Rizal",
      role: "Chairman of",
      subtitle: "Steering Committee",
      image: "/usama.png",
    },
    {
      name: "Evan Saepul Rohman",
      role: "Vice Chairman of",
      subtitle: "Steering Committee",
      image: "/evan.png",
    },
  ];

  const organizingCommittee = [
    {
      name: "M. Kaila",
      role: "Project Director",
      subtitle: "Organizing Committee",
      image: "/kaila.png",
    },
    {
      name: "Nabila R.",
      role: "Secretary",
      subtitle: "Organizing Committee",
      image: "/nabila.png",
    },
    {
      name: "Khopipah Indah",
      role: "Finance",
      subtitle: "Organizing Committee",
      image: "/khopiph.png",
    },
  ];

  const teamMembers = [
    {
      name: "Lutfi Julpian",
      role: "Creative Director",
      image: "/lutfi.png",
    },
    {
      name: "Kustian M.",
      role: "Graphic Designer",
      image: "/kustian.png",
    },
    {
      name: "M. Fazel",
      role: "Promotion Officer",
      image: "/fazel.png",
    },
    {
      name: "Silvia Farida",
      role: "Partnership Coordinator",
      image: "/silvia.png",
    },
    {
      name: "Yuldan N.",
      role: "Venue Coordinator",
      image: "/yuldan.png",
    },

    {
      name: "Ali Irvan",
      role: "PR & Media Coodinator",
      image: "/ali.png",
    },
  ];

  return (
    <div
      ref={sectionRef}
      className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-6 sm:py-12 px-4 relative overflow-hidden"
    >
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

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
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

        @keyframes rotateIn {
          from {
            opacity: 0;
            transform: rotate(-10deg) scale(0.8);
          }
          to {
            opacity: 1;
            transform: rotate(0deg) scale(1);
          }
        }

        .animate-title {
          opacity: 0;
        }

        .animate-title.visible {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        .animate-subtitle {
          opacity: 0;
        }

        .animate-subtitle.visible {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-steering-1 {
          opacity: 0;
        }

        .animate-steering-1.visible {
          animation: scaleIn 0.6s ease-out 0.2s forwards;
        }

        .animate-steering-2 {
          opacity: 0;
        }

        .animate-steering-2.visible {
          animation: scaleIn 0.6s ease-out 0.3s forwards;
        }

        .animate-organizing-1 {
          opacity: 0;
        }

        .animate-organizing-1.visible {
          animation: scaleIn 0.6s ease-out 0.4s forwards;
        }

        .animate-organizing-2 {
          opacity: 0;
        }

        .animate-organizing-2.visible {
          animation: scaleIn 0.6s ease-out 0.5s forwards;
        }

        .animate-organizing-3 {
          opacity: 0;
        }

        .animate-organizing-3.visible {
          animation: scaleIn 0.6s ease-out 0.6s forwards;
        }

        .animate-team-1 {
          opacity: 0;
        }

        .animate-team-1.visible {
          animation: rotateIn 0.5s ease-out 0.7s forwards;
        }

        .animate-team-2 {
          opacity: 0;
        }

        .animate-team-2.visible {
          animation: rotateIn 0.5s ease-out 0.8s forwards;
        }

        .animate-team-3 {
          opacity: 0;
        }

        .animate-team-3.visible {
          animation: rotateIn 0.5s ease-out 0.9s forwards;
        }

        .animate-team-4 {
          opacity: 0;
        }

        .animate-team-4.visible {
          animation: rotateIn 0.5s ease-out 1s forwards;
        }

        .animate-team-5 {
          opacity: 0;
        }

        .animate-team-5.visible {
          animation: rotateIn 0.5s ease-out 1.1s forwards;
        }

        .animate-team-6 {
          opacity: 0;
        }

        .animate-team-6.visible {
          animation: rotateIn 0.5s ease-out 1.2s forwards;
        }

        .animate-decor-top {
          opacity: 0;
        }

        .animate-decor-top.visible {
          animation: slideInRight 1s ease-out 0.2s forwards;
        }

        .animate-decor-bottom {
          opacity: 0;
        }

        .animate-decor-bottom.visible {
          animation: slideInLeft 1s ease-out 0.3s forwards;
        }
      `}</style>

      {/* Decorative Elements */}
      <div
        className={`absolute top-0 right-0 w-64 h-64 animate-decor-top ${
          isVisible ? "visible" : ""
        }`}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-red-500 via-orange-500 to-yellow-500 transform rotate-45 translate-x-16 -translate-y-8"></div>
        <div className="absolute top-8 right-8 w-48 h-48 bg-linear-to-br from-purple-600 to-purple-800 transform rotate-45 rounded-3xl"></div>
      </div>

      <div
        className={`absolute bottom-0 left-0 w-32 h-32 animate-decor-bottom ${
          isVisible ? "visible" : ""
        }`}
      >
        <div className="w-full h-full bg-linear-to-tr from-orange-500 to-red-500"></div>
      </div>

      <div
        className={`absolute bottom-12 left-16 w-48 h-48 bg-linear-to-br from-purple-700 to-indigo-800 transform -rotate-12 rounded-3xl animate-decor-bottom ${
          isVisible ? "visible" : ""
        }`}
      ></div>

      {/* Purple Ribbon */}
      <div
        className={`absolute top-8 right-12 w-24 h-64 bg-linear-to-b from-purple-600 via-purple-700 to-purple-800 transform rotate-12 shadow-2xl animate-decor-top ${
          isVisible ? "visible" : ""
        }`}
        style={{
          clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 50% 85%, 0% 100%)",
        }}
      ></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h1
          className={`text-xl md:text-5xl font-bold text-center mb-8 sm:mb-16 text-gray-800 animate-title ${
            isVisible ? "visible" : ""
          }`}
        >
          Organizing Team
        </h1>

        {/* Steering Committee */}
        <div className="mb-8 sm:mb-16">
          <h2
            className={`text-lg sm:text-2xl font-semibold text-center mb-8 text-gray-700 animate-subtitle ${
              isVisible ? "visible" : ""
            }`}
          >
            Steering Committee
          </h2>
          <div className="flex justify-center gap-2 sm:gap-8 flex-wrap sm:flex-nowrap">
            {steeringCommittee.map((member, index) => (
              <div
                key={index}
                className={`relative w-24 h-auto sm:w-48 sm:h-72 animate-steering-${
                  index + 1
                } ${isVisible ? "visible" : ""}`}
              >
                <div className="rounded-2xl sm:rounded-3xl bg-linear-to-b from-[#FE7C12] via-[#FB222C] to-[#AC279B] p-2 sm:p-6 shadow-lg sm:shadow-xl flex flex-col h-full">
                  <div className="w-full aspect-square rounded-2xl sm:rounded-3xl overflow-hidden mb-2 sm:mb-4 shrink-0">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center text-white mt-auto">
                    <h3 className="text-[10px] sm:text-lg font-bold mb-0.5 sm:mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[9px] sm:text-sm font-medium mb-0.5">
                      {member.role}
                    </p>
                    <p className="text-[8px] sm:text-xs opacity-90">
                      {member.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organizing Committee */}
        <div className="mb-8 sm:mb-16">
          <h2
            className={`text-lg sm:text-2xl font-semibold text-center mb-4 sm:mb-8 text-gray-700 animate-subtitle ${
              isVisible ? "visible" : ""
            }`}
          >
            Organizing Committee
          </h2>

          <div className="flex justify-center gap-2 sm:gap-8 flex-wrap sm:flex-nowrap">
            {organizingCommittee.map((member, index) => (
              <div
                key={index}
                className={`relative w-24 h-auto sm:w-48 sm:h-72 animate-organizing-${
                  index + 1
                } ${isVisible ? "visible" : ""}`}
              >
                <div className="rounded-2xl sm:rounded-3xl bg-linear-to-b from-[#FE7C12] via-[#FB222C] to-[#AC279B] p-2 sm:p-6 shadow-lg sm:shadow-xl flex flex-col h-full">
                  <div className="w-full aspect-square rounded-2xl sm:rounded-3xl overflow-hidden mb-2 sm:mb-4 shrink-0">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center text-white mt-auto">
                    <h3 className="text-[10px] sm:text-lg font-bold mb-0.5 sm:mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[9px] sm:text-sm font-medium mb-0.5">
                      {member.role}
                    </p>
                    <p className="text-[8px] sm:text-xs opacity-90">
                      {member.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div>
          <div className="flex justify-center gap-2 sm:gap-6 flex-wrap max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className={`relative w-24 h-auto sm:w-48 sm:h-72 animate-team-${
                  index + 1
                } ${isVisible ? "visible" : ""}`}
              >
                <div className="rounded-2xl sm:rounded-3xl bg-linear-to-b from-[#FE7C12] via-[#FB222C] to-[#AC279B] p-2 sm:p-4 shadow-lg sm:shadow-xl flex flex-col h-full">
                  <div className="w-full aspect-square rounded-2xl sm:rounded-3xl overflow-hidden mb-2 sm:mb-3 shrink-0">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center text-white mt-auto">
                    <h3 className="text-[10px] sm:text-sm font-bold mb-0.5">
                      {member.name}
                    </h3>
                    <p className="text-[8px] sm:text-xs opacity-90">
                      {member.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;

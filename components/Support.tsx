'use client'
import React from 'react';
import { Mail, Globe, Phone } from 'lucide-react';
import Image from 'next/image';

const Support = () => {
  return (
    <div id='contact'
      className="w-full  bg-cover bg-center flex flex-col items-center justify-center py-8 sm:py-16 px-4"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=1080&fit=crop')",
        backgroundColor: "#5B21B6",
        backgroundBlendMode: "multiply",
      }}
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
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-title {
          animation: fadeInDown 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-subtitle {
          animation: fadeInUp 0.6s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-card {
          animation: fadeInLeft 0.8s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-buttons {
          animation: fadeInRight 0.8s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-logo {
          animation: scaleIn 0.6s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-footer {
          animation: fadeInUp 0.6s ease-out 0.8s forwards;
          opacity: 0;
        }
      `}</style>

      <div className="max-w-4xl w-full relative z-10">
        {/* Main Title */}
        <h1 className="text-xl md:text-5xl lg:text-5xl font-bold text-white text-center mb-4 animate-title">
          Dukung Gerakan Kreator Lokal
        </h1>

        {/* Subtitle */}
        <p className="text-white text-center text-sm md:text-lg mb-6 sm:mb-12 max-w-2xl mx-auto animate-subtitle">
          Jadilah bagian dari pertumbuhan ekonomi digital Indonesia bersama Influencer Summit 2025
        </p>

        {/* Contact Card and Buttons */}
        <div className="flex flex-col lg:flex-row gap-6 justify-center items-center mb-6 sm:mb-12">
          {/* Contact Card */}
          <div className="bg-transparent rounded-3xl border-2 border-white/50 p-6 md:p-8 shrink-0 animate-card">
            <h2 className="text-xl font-bold text-white mb-4 text-center">
              Hubungi Kami
            </h2>

            <div className="space-y-3">
              {/* Email */}
              <div className="flex items-center gap-3 text-white">
                <Mail className="w-6 h-6 shrink-0" />
                <a href="mailto:gentracreatorhub@gmail.com">
                    <span className="text-sm md:text-base">gentracreatorhub@gmail.com</span>
                </a>
              </div>

              {/* Website */}
              <div className="flex items-center gap-3 text-white">
                <Globe className="w-6 h-6 shrink-0" />
                <a href="https://www.gencreatorhub.com">
                    <span className="text-sm md:text-base">gencreatorhub.com</span>
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 text-white">
                <Phone className="w-6 h-6 shrink-0" />
                <a href="https://wa.me/6281111018811">
                    <span className="text-sm md:text-base">+62 811-1101-8811</span>
                </a>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex md:flex-col gap-1 md:gap-4 animate-buttons">
            <button className="text-[10px] md:text-base px-3 md:px-10 py-1 md:py-3 bg-linear-to-r from-orange-400 to-orange-500 text-white font-bold  rounded-lg md:rounded-full hover:shadow-lg transition-all whitespace-nowrap">
              Daftar Brand
            </button>
            <button className="text-[10px] md:text-base px-3 md:px-10 py-1 md:py-3 bg-linear-to-r from-orange-400 to-orange-500 text-white font-bold  rounded-lg md:rounded-full hover:shadow-lg transition-all whitespace-nowrap">
              Daftar Influencer
            </button>
            <a href="https://drive.google.com/file/d/1GVCQo163m-reFuEweio2FVqRAH_zKwSp/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer">
              <button className="text-[10px] md:text-base px-3 md:px-10 py-1 md:py-3 bg-linear-to-r from-orange-400 to-orange-500 text-white font-bold  rounded-lg md:rounded-full hover:shadow-lg transition-all whitespace-nowrap h-full">
              Download Proposal
            </button>
            </a>
          </div>
        </div>

        {/* Footer Logos */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-4 animate-logo">
            {/* <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-white font-bold text-sm">DILO EVENT</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-white font-bold text-lg">gentra.id</span>
            </div> */}
            <Image
            src="/gch-gentra.png"
            alt='gch'
            width={1000}
            height={1000}
            className='w-60  md:w-100'
            />
          </div>
          
          <div className="text-center text-white/70 text-xs animate-footer">
            <p>© 2025 <b>PT Gentra Media Utama</b>. All Rights Reserved</p>
            <p className="mt-1">Hak cipta dilindungi undang-undang</p>
          </div>
        </div>
      </div>

      {/* Bottom decorative elements
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-30">
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-600 rounded-full blur-3xl"></div>
      </div> */}
    </div>
  );
};

export default Support;
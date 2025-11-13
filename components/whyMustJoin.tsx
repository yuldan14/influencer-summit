'use client'
import React from 'react';

// Data untuk setiap poin, termasuk path ikon dan teks
const joinReasons = [
  { iconSrc: '/pengikut-hitam.png', alt: 'Community Icon', text: 'Eksposur langsung ke komunitas kreator dan audiens digital aktif' },
  { iconSrc: '/brand.png', alt: 'Brand Icon', text: 'Kesempatan aktivitas brand yang menarik dan interaktif' },
  { iconSrc: '/handshake.png', alt: 'Handshake Icon', text: 'Citra brand yang mendukung pemberdayaan dan pertumbuhan ekonomi kreatif' },
  { iconSrc: '/growth.png', alt: 'Event Icon', text: 'Event terbesar di priangan dengan fokus pada kreator' },
  { iconSrc: '/Trophy.png', alt: 'Trophy Icon', text: 'Apresiasi GEN award untuk kreator berdampak' },
];

const WhyMustJoin = () => {
  return (
    <div className='bg-white text-black py-16 px-4 md:px-10 relative overflow-hidden'>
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

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes rotate {
          from {
            opacity: 0;
            transform: rotate(-10deg) scale(0.8);
          }
          to {
            opacity: 0.8;
            transform: rotate(0deg) scale(1);
          }
        }

        @keyframes rotateReverse {
          from {
            opacity: 0;
            transform: rotate(190deg) scale(0.8);
          }
          to {
            opacity: 0.8;
            transform: rotate(180deg) scale(1);
          }
        }

        .animate-title {
          animation: fadeInDown 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-star-top {
          animation: rotate 1s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-star-bottom {
          animation: rotateReverse 1s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-item-1 {
          animation: fadeInLeft 0.6s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-item-2 {
          animation: fadeInLeft 0.6s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-item-3 {
          animation: fadeInLeft 0.6s ease-out 0.8s forwards;
          opacity: 0;
        }

        .animate-item-4 {
          animation: fadeInLeft 0.6s ease-out 1s forwards;
          opacity: 0;
        }

        .animate-item-5 {
          animation: fadeInLeft 0.6s ease-out 1.2s forwards;
          opacity: 0;
        }
      `}</style>

      {/* Gambar Latar Belakang Sudut */}
      <img 
        src="/Star 3.png" 
        alt="Decorative Corner Graphic" 
        className="absolute -top-20 right-0 w-60 h-auto opacity-80 hidden md:block animate-star-top"
      />
      <img 
        src="/Star 3.png" 
        alt="Decorative Corner Graphic" 
        className="absolute -bottom-30 -left-20 w-65 h-auto rotate-310  opacity-80 hidden md:block animate-star-bottom"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-12 animate-title">
          Why You Should Join?
        </h1>

        {/* Daftar Poin */}
        <div className="flex flex-col gap-10">
          {joinReasons.map((reason, index) => (
            <div key={index} className={`flex items-start gap-4 sm:gap-6 animate-item-${index + 1}`}>
              
              {/* Ikon */}
              <div className="shrink-0 pt-1">
                <img 
                  src={reason.iconSrc} 
                  alt={reason.alt} 
                  // Sesuaikan ukuran ikon di sini
                  className="w-8 h-8 sm:w-10 sm:h-10 object-contain" 
                />
              </div>
              
              {/* Teks Poin */}
              <p className="text-sm sm:text-xl font-medium max-w-xl">
                {reason.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WhyMustJoin;
'use client'
import React, { useEffect, useRef } from 'react';

// Data untuk setiap poin
const joinReasons = [
  { iconSrc: '/pengikut-hitam.png', alt: 'Community Icon', text: 'Eksposur langsung ke komunitas kreator dan audiens digital aktif' },
  { iconSrc: '/brand.png', alt: 'Brand Icon', text: 'Kesempatan aktivitas brand yang menarik dan interaktif' },
  { iconSrc: '/Handshake.png', alt: 'Handshake Icon', text: 'Citra brand yang mendukung pemberdayaan dan pertumbuhan ekonomi kreatif' },
  { iconSrc: '/growth.png', alt: 'Event Icon', text: 'Event terbesar di Priangan dengan fokus pada kreator' },
  { iconSrc: '/Trophy.png', alt: 'Trophy Icon', text: 'Apresiasi GEN award untuk kreator berdampak' },
];

const WhyMustJoin = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="font-sans bg-white text-black py-10 sm:py-16 px-4 md:px-10 relative overflow-hidden"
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

        /* ============ DASAR (sebelum terlihat) ============ */
        .animate-on-scroll {
          opacity: 0;
        }

        /* ============ AKTIF (saat terlihat) ============ */
        .animate-on-scroll.animate-visible.animate-title {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        .animate-on-scroll.animate-visible.animate-star-top {
          animation: rotate 1s ease-out 0.2s forwards;
        }

        .animate-on-scroll.animate-visible.animate-star-bottom {
          animation: rotateReverse 1s ease-out 0.3s forwards;
        }

        .animate-on-scroll.animate-visible.animate-item-1 {
          animation: fadeInLeft 0.6s ease-out 0.4s forwards;
        }

        .animate-on-scroll.animate-visible.animate-item-2 {
          animation: fadeInLeft 0.6s ease-out 0.6s forwards;
        }

        .animate-on-scroll.animate-visible.animate-item-3 {
          animation: fadeInLeft 0.6s ease-out 0.8s forwards;
        }

        .animate-on-scroll.animate-visible.animate-item-4 {
          animation: fadeInLeft 0.6s ease-out 1s forwards;
        }

        .animate-on-scroll.animate-visible.animate-item-5 {
          animation: fadeInLeft 0.6s ease-out 1.2s forwards;
        }
      `}</style>

      {/* Gambar dekoratif pojok */}
      <img
        src="/Star 3.png"
        alt="Decorative Corner Graphic"
        className="absolute -top-20 right-0 w-40 md:w-60 h-auto opacity-80  md:block animate-on-scroll animate-star-top"
      />
      <img
        src="/Star 3.png"
        alt="Decorative Corner Graphic"
        className="absolute -bottom-30 -left-10 md:-bottom-30 md:-left-20 w-40 md:w-60 h-auto rotate-310 opacity-80  md:block animate-on-scroll animate-star-bottom"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Judul */}
        <h1 className="text-xl sm:text-4xl font-bold text-center mb-6 sm:mb-12 animate-on-scroll animate-title">
          Why You Should Join?
        </h1>

        {/* Daftar alasan */}
        <div className="flex flex-col gap-3 md:gap-10">
          {joinReasons.map((reason, index) => (
            <div
              key={index}
              className={`flex  h-5 sm:h-auto  items-start gap-4 sm:gap-6 animate-on-scroll animate-item-${index + 1}`}
            >
              {/* Ikon */}
              <div className="shrink-0 ">
                <img
                  src={reason.iconSrc}
                  alt={reason.alt}
                  className="w-5 h-5 sm:w-10 sm:h-10 object-contain"
                />
              </div>

              {/* Teks */}
              <div className="text-[8px] sm:text-xl font-medium max-w-xl  flex items-center h-full">
                {reason.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyMustJoin;

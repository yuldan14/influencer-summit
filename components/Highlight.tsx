'use client'
import React, { useState, useRef } from 'react';
import Image from 'next/image';

const photos = [
  { id: 1, src: '/workshop.jpg', caption: 'Workshop & Talkshow' },
  { id: 2, src: '/bcn.jpg', caption: 'Brand - Creator Networking' },
  { id: 3, src: '/ga.jpg', caption: 'Gen Award 2025' },
  { id: 4, src: '/ent.jpg', caption: 'Entertainment' },
];

const Highlight = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Fungsi next dan prev
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  // Fungsi gesture swipe
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const swipeThreshold = 50; // minimal jarak geser
    if (diff > swipeThreshold) {
      nextSlide(); // geser ke kiri → next
    } else if (diff < -swipeThreshold) {
      prevSlide(); // geser ke kanan → prev
    }
  };

  return (
    <div
      className="w-screen font-sans sm:py-16 py-8  px-4 bg-cover bg-center flex flex-col items-center relative   sm:pb-32"
      style={{
        backgroundImage: "url('/highlight.png')",
        backgroundColor: "#007AFF",
        backgroundBlendMode: "multiply",
      }}
    >
      <h1 className="text-white text-xl sm:text-3xl font-bold mb-10 z-10">Highlight Event</h1>

      <div className="relative w-full flex items-center justify-center">
        {/* Panah kiri - sembunyikan di mobile */}
        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute left-4 sm:left-8 md:left-16 lg:left-0 top-1/2 transform -translate-y-1/2 p-2 sm:p-3 text-white z-20 transition-all duration-300 hover:scale-110"
          aria-label="Previous slide"
        >
          <img
            src="/panah-neg.png"
            alt="Previous"
            className="w-12 sm:w-16 md:w-20"
          />
        </button>

        {/* Kontainer Carousel dengan gesture */}
        <div
          className="relative w-full max-w-[1000px] overflow-hidden mx-auto"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {photos.map((photo) => (
              <div key={photo.id} className="min-w-full flex flex-col items-center">
                <div className="overflow-hidden rounded-[40px] shadow-2xl w-full max-w-[1314px] h-48 sm:h-80 md:h-[400px] lg:h-[500px]">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    width={1000}
                    height={1000}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="mt-6 md:mt-8 w-full text-center">
                  <p className="text-white text-xl sm:text-3xl font-bold px-4">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panah kanan - sembunyikan di mobile */}
        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-4 sm:right-8 md:right-16 lg:right-0 top-1/2 transform -translate-y-1/2 p-2 sm:p-3 text-white z-20 transition-all duration-300 hover:scale-110"
          aria-label="Next slide"
        >
          <img
            src="/panah-neg.png"
            alt="Next"
            className="w-12 sm:w-16 md:w-20 rotate-180"
          />
        </button>
      </div>

      {/* Dots indicator */}
      <div className="flex gap-2 mt-8 z-10">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Highlight;

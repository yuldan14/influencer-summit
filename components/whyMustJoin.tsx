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
      {/* Gambar Latar Belakang Sudut (Asumsi Anda menyimpannya di /corner.png) */}
      {/* Ini hanya contoh penempatan berdasarkan gambar. Anda mungkin perlu menyesuaikan z-index dan posisi absolut. */}
      <img 
        src="/Star 3.png" 
        alt="Decorative Corner Graphic" 
        className="absolute -top-20 right-0 w-60 h-auto z-100 opacity-80 hidden md:block"
      />
      <img 
        src="/Star 3.png" 
        alt="Decorative Corner Graphic" 
        className="absolute -bottom-50 left-0 w-62 h-auto rotate-180 z-100 opacity-80 hidden md:block"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Kenapa Harus Bergabung?
        </h1>

        {/* Daftar Poin */}
        <div className="flex flex-col gap-10">
          {joinReasons.map((reason, index) => (
            <div key={index} className="flex items-start gap-4 sm:gap-6">
              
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
              <p className="text-lg sm:text-xl font-medium max-w-xl">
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
import React from "react";

const TentangEvent = () => {
  return (
    <div
    id="information"
    className="bg-white text-black px-4 sm:px-10 py-10 min-h-screen font-sans"> 
      
      {/* ========================================================== */}
      {/* 1. BAGIAN TENTANG EVENT (Teks Kiri, Gambar Kanan di Desktop) */}
      {/* ========================================================== */}
      {/* flex-col-reverse: Di mobile, Gambar (didefinisikan kedua) akan berada di atas Teks (didefinisikan pertama) */}
      {/* md:flex-row: Di desktop, urutan kembali normal (Teks Kiri, Gambar Kanan) */}
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 mb-10">
        
        {/* Teks "Tentang Event" (didefinisikan PERTAMA di kode) */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-3">
          <h1 className="font-bold text-[32px] md:text-[50px] mt-2 md:mt-10 ">About Event</h1> 
          <p className="text-[16px] md:text-[21px]">
            Influencer Summit merupakan event yang mempertemukan para
            influencer, brand, media, dan pelaku industri digital untuk
            berjejaring, berbagi wawasan, dan membangun kolaborasi strategis.
          </p>
        </div>

        {/* Gambar (didefinisikan KEDUA di kode) */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src="/m.png"
            alt="Event Logo"
            className="max-w-[150px] sm:max-w-xs md:max-w-sm lg:max-w-md h-auto" 
          />
        </div>
      </div>

      {/* ========================================================== */}
      {/* 2. BAGIAN TUJUAN & MANFAAT (2 Kolom di Desktop, 2 Kolom Grid di Mobile) */}
      {/* ========================================================== */}
      <div className="mt-10 ">
        <h1 className="font-bold text-[32px] md:text-[50px] mb-6 text-center md:text-left">Goals and Benefits</h1>

        {/* Kontainer Poin: grid-cols-2 di mobile, flex-row di desktop */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 md:flex md:flex-row justify-between text-[16px] md:text-[21px]">
          
          {/* Kolom Kiri */}
          <div className="col-span-1 w-full md:w-1/2 flex flex-col gap-4">
            <ul className="list-none space-y-4">
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Memberdayakan kreator agar memiliki kapasitas, wawasan, dan
                mindset pertumbuhan dalam industri digital.
              </li>
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Mendorong kolaborasi antara kreator, brand, dan komunitas untuk
                menciptakan dampak sosial dan ekonomi yang positif.
              </li>
            </ul>
          </div>

          {/* Kolom Kanan */}
          <div className="col-span-1 w-full md:w-1/2 flex flex-col gap-4">
            <ul className="list-none space-y-4">
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Membuka peluang aktivasi dan eksposur brand di komunitas kreatif
                digital.
              </li>
              <li className="flex">
                <span className="mr-1 md:mr-2 text-gray-800">•</span>
                Membangun ekonomi kreatif yang berkelanjutan melalui kegiatan
                edukasi, networking, dan apresiasi.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TentangEvent;
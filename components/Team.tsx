import React from 'react';

const Team = () => {
  const steeringCommittee = {
    name: "Usama A. Rizal",
    role: "Ketua",
    subtitle: "Streering Committee",
    image: "/usama.png"
  };

  const organizingCommittee = [
    {
      name: "M. Kaila",
      role: "Secretary",
      subtitle: "Organizing Committee",
      image: "/kaila.png"
    },
    {
      name: "Nabila R.",
      role: "Secretary",
      subtitle: "Organizing Committee",
      image: "/nabila.png"
    }
  ];

  const teamMembers = [
    {
      name: "Lutfi Julpian",
      role: "Divisi Kreatif",
      image: "/lutfi.png"
    },
    {
      name: "Kustian M.",
      role: "Divisi Kreatif",
      image: "/kustian.png"
    },
    {
      name: "M. Fazel",
      role: "Divisi Kreatif",
      image: "/fazel.png"
    },
    {
      name: "Silvia Farida",
      role: "Sponsorship",
      image: "/silvia.png"
    },
    {
      name: "Yuldan N.",
      role: "Sponsorship",
      image: "/yuldan.png"
    },
    {
      name: "Khopipah Indah",
      role: "Divisi Acara",
      image: "/khopiph.png"
    },
    {
      name: "Ali Irvan",
      role: "Divisi Acara",
      image: "/ali.png"
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-12 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64">
        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-red-500 via-orange-500 to-yellow-500 transform rotate-45 translate-x-16 -translate-y-8"></div>
        <div className="absolute top-8 right-8 w-48 h-48 bg-linear-to-br from-purple-600 to-purple-800 transform rotate-45 rounded-3xl"></div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-32 h-32">
        <div className="w-full h-full bg-linear-to-tr from-orange-500 to-red-500"></div>
      </div>

      <div className="absolute bottom-12 left-16 w-48 h-48 bg-linear-to-br from-purple-700 to-indigo-800 transform -rotate-12 rounded-3xl"></div>

      {/* Purple Ribbon */}
      <div className="absolute top-8 right-12 w-24 h-64 bg-linear-to-b from-purple-600 via-purple-700 to-purple-800 transform rotate-12 shadow-2xl" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 50% 85%, 0% 100%)' }}></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-800">
          Organizing Team
        </h1>

        {/* Steering Committee */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-center mb-8 text-gray-700">
            Streering Committee
          </h2>
          <div className="flex justify-center">
            <div className="relative w-48">
              <div className="rounded-3xl bg-linear-to-b from-[#FE7C12] via-[#FB222C] to-[#AC279B] p-6 shadow-xl">
                <div className="w-full aspect-square rounded-3xl overflow-hidden  mb-4">
                  <img 
                    src={steeringCommittee.image} 
                    alt={steeringCommittee.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center text-white">
                  <h3 className="text-lg font-bold mb-1">{steeringCommittee.name}</h3>
                  <p className="text-sm font-medium mb-0.5">{steeringCommittee.role}</p>
                  <p className="text-xs opacity-90">{steeringCommittee.subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Organizing Committee */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-center mb-8 text-gray-700">
            Organizing Committee
          </h2>
          <div className="flex justify-center gap-8 flex-wrap">
            {organizingCommittee.map((member, index) => (
              <div key={index} className="relative w-36 md:w-48">
                <div className="rounded-3xl bg-linear-to-b from-[#FE7C12] via-[#FB222C] to-[#AC279B] p-6 shadow-xl">
                  <div className="w-full Zct-square rounded-3xl overflow-hidden  mb-4">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center text-white">
                    <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                    <p className="text-sm font-medium mb-0.5">{member.role}</p>
                    <p className="text-xs opacity-90">{member.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div>
          <div className="flex justify-center gap-6 flex-wrap max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <div key={index} className="relative w-36 md:w-48">
                <div className="rounded-3xl bg-linear-to-b from-[#FE7C12] via-[#FB222C] to-[#AC279B] p-4 shadow-xl">
                  <div className="w-full aspect-square rounded-3xl overflow-hidden  mb-3">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center text-white">
                    <h3 className="text-sm font-bold mb-0.5">{member.name}</h3>
                    <p className="text-xs opacity-90">{member.role}</p>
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
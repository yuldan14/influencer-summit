import React from 'react';

// Data for each point, including icon path and text
const joinReasons = [
  { iconSrc: '/pengikut-hitam.png', alt: 'Community Icon', text: 'Direct exposure to the creator community and active digital audience' },
  { iconSrc: '/brand.png', alt: 'Brand Icon', text: 'Opportunities for engaging and interactive brand activities' },
  { iconSrc: '/handshake.png', alt: 'Handshake Icon', text: 'Brand image that supports empowerment and creative economic growth' },
  { iconSrc: '/growth.png', alt: 'Event Icon', text: 'The largest event in Priangan focused on creators' },
  { iconSrc: '/Trophy.png', alt: 'Trophy Icon', text: 'GEN award appreciation for impactful creators' },
];

const WhyMustJoin = () => {
  return (
    <div className='bg-white text-black py-16 px-4 md:px-10 relative overflow-hidden'>
      {/* Background Corner Image (Assuming you saved it in /corner.png) */}
      {/* This is just an example placement based on the image. You may need to adjust z-index and absolute positioning. */}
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
          Why You Should Join?
        </h1>

        {/* List of Points */}
        <div className="flex flex-col gap-10">
          {joinReasons.map((reason, index) => (
            <div key={index} className="flex items-start gap-4 sm:gap-6">
              
              {/* Icon */}
              <div className="shrink-0 pt-1">
                <img 
                  src={reason.iconSrc} 
                  alt={reason.alt} 
                  // Adjust icon size here
                  className="w-8 h-8 sm:w-10 sm:h-10 object-contain" 
                />
              </div>
              
              {/* Point Text */}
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
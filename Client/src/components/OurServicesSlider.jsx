import React from "react";
import { GoNorthStar } from "react-icons/go";

const OurServicesSlider = () => {
  const services = [
    "Dental Implants",
    "Teeth Whitening", 
    "Root Canal Treatment",
    "Orthodontics",
    "Cosmetic Dentistry",
    "Oral Surgery",
    "Periodontics",
    "Pediatric Dentistry",
    "Dental Fillings",
    "Emergency Care"
  ];

  return (
    <div className="relative w-full bg-white overflow-hidden py-8 md:py-12 lg:py-16">
      {/* Gradient fade on sides - Desktop */}
      <div className="hidden lg:block absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-white via-white to-transparent z-10"></div>
      <div className="hidden lg:block absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-white via-white to-transparent z-10"></div>
      
      {/* Gradient fade on sides - Mobile/Tablet */}
      <div className="lg:hidden absolute left-0 top-0 w-12 h-full bg-gradient-to-r from-white via-white to-transparent z-10"></div>
      <div className="lg:hidden absolute right-0 top-0 w-12 h-full bg-gradient-to-l from-white via-white to-transparent z-10"></div>
      
      {/* First Slider Track */}
      <div className="flex whitespace-nowrap animate-marquee mb-6 md:mb-8">
        {[...services, ...services].map((service, index) => (
          <div
            key={`first-${index}`}
            className="inline-flex items-center mx-4 md:mx-8"
          >
            <span className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 hover:text-[#9b593c] transition-colors duration-300">
              {service}
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl text-[#9b593c] mx-4 md:mx-6 lg:mx-8 animate-pulse">
              <GoNorthStar />
            </span>
          </div>
        ))}
      </div>

      {/* Second Slider Track (Reverse) */}
      {/* <div className="flex whitespace-nowrap animate-marquee-reverse">
        {[...services.reverse(), ...services.reverse()].map((service, index) => (
          <div
            key={`second-${index}`}
            className="inline-flex items-center mx-4 md:mx-8"
          >
            <span className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 hover:text-[#7a472f] transition-colors duration-300">
              {service}
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl text-[#9b593c] mx-4 md:mx-6 lg:mx-8 animate-pulse">
              <GoNorthStar />
            </span>
          </div>
        ))}
      </div> */}

      {/* Add animation styles */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        
        .animate-marquee-reverse {
          animation: marquee-reverse 35s linear infinite;
        }
        
        .animate-marquee:hover,
        .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default OurServicesSlider;
import React, { useState, useEffect } from "react";
import Image from "../assets/Image.png";
import { GoNorthStar } from "react-icons/go";
import { FiArrowRight, FiPhone } from "react-icons/fi";

const LandingPage2 = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleCallClick = () => {
    window.location.href = "tel:4805550103";
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-[#9b593c] via-[#8a4f35] to-[#7a472f] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[size:40px_40px]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-10">
        <GoNorthStar className="w-32 h-32 text-white animate-spin-slow" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-10">
        <GoNorthStar className="w-40 h-40 text-white animate-spin-slow" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Main Heading Section */}
        <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="text-center lg:text-left mb-12 lg:mb-16">
            {/* Decorative Line */}
            <div className="hidden lg:block absolute left-0 top-40 w-24 h-1 bg-gradient-to-r from-[#f5d07a] to-transparent"></div>
            
            <div className="space-y-4 lg:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white font-serif font-bold leading-tight">
                Transform Your
                <span className="block lg:inline"> Smile</span>
              </h1>
              
              <div className="flex flex-col lg:flex-row items-center lg:items-end gap-4 lg:gap-6">
                <div className="flex items-center gap-4">
                  <GoNorthStar className="text-[#f5d07a] w-12 h-12 lg:w-16 lg:h-16 animate-pulse" />
                  <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-serif font-light">
                    with State-of-the
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col lg:flex-row items-center lg:items-end gap-4 lg:gap-8">
                <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-serif font-bold">
                  Art
                </span>
                
                <div className="flex items-center gap-6 lg:gap-8">
                  <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#f5d07a] font-serif font-bold">
                    Dental Care
                  </span>
                  
                  {/* Profile Image */}
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-[#f5d07a] to-[#e6b74c] rounded-full blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full border-4 border-white/20 overflow-hidden transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <img
                        src={Image}
                        alt="Dental Specialist"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
                      <div className="w-6 h-6 bg-[#9b593c] rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className={`grid lg:grid-cols-12 gap-8 lg:gap-16 items-center transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Left Spacer */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="h-64 relative">
              <div className="absolute bottom-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#f5d07a] to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-24 h-1 bg-[#f5d07a]"></div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-10">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              {/* Description */}
              <div className="space-y-8">
                <p className="text-lg sm:text-xl text-[#f6e6cf] leading-relaxed font-light max-w-2xl">
                  It includes regular check-ups, cleanings, fillings, root canals,
                  extractions, and cosmetic procedures like teeth whitening and orthodontics.
                </p>
                
                {/* Features List */}
                <div className="space-y-4">
                  {[
                    "Advanced Digital Imaging",
                    "Pain-Free Treatments",
                    "Same-Day Emergency Care",
                    "Lifetime Warranty on Procedures"
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 group cursor-default">
                      <div className="w-2 h-2 bg-[#f5d07a] rounded-full transform transition-transform duration-300 group-hover:scale-150"></div>
                      <span className="text-[#f6e6cf] font-medium group-hover:text-white transition-colors">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                <button className="group flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium transition-all duration-300 hover:bg-white/20 hover:gap-5 hover:scale-105 active:scale-95">
                  <span>Schedule Your Visit</span>
                  <FiArrowRight className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>

              {/* Contact Card */}
              <div className="relative">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 lg:p-10 space-y-8 shadow-2xl">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-[#f5d07a]/20 rounded-lg">
                        <FiPhone className="w-6 h-6 text-[#f5d07a]" />
                      </div>
                      <span className="text-[#f6e6cf] font-medium">Book Appointment</span>
                    </div>
                    
                    <div className="group cursor-pointer" onClick={handleCallClick}>
                      <a className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#f5d07a] hover:text-white transition-colors duration-300">
                        (480) 555-0103
                      </a>
                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-sm text-[#f6e6cf] group-hover:text-white transition-colors">
                          Available 24/7 for emergencies
                        </span>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Contact Info */}
                  <div className="pt-6 border-t border-white/10 space-y-4">
                    <div className="text-[#f6e6cf]">
                      <div className="text-sm opacity-80 mb-1">Email Address</div>
                      <div className="font-medium hover:text-white transition-colors cursor-pointer">
                        care@gentledental.com
                      </div>
                    </div>
                    
                    <div className="text-[#f6e6cf]">
                      <div className="text-sm opacity-80 mb-1">Visit Our Clinic</div>
                      <div className="font-medium hover:text-white transition-colors cursor-pointer">
                        123 Dental Avenue, Suite 100
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Corner */}
                <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-[#f5d07a] rounded-tr-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-[#f5d07a] rounded-bl-2xl"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className={`mt-16 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {[
            { value: "98%", label: "Patient Satisfaction" },
            { value: "25+", label: "Years Experience" },
            { value: "10k+", label: "Smiles Transformed" },
            { value: "50+", label: "Expert Specialists" }
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-500 group cursor-default">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:text-[#f5d07a] transition-colors">
                {stat.value}
              </div>
              <div className="text-[#f6e6cf] text-sm lg:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center">
          <div className="text-xs text-[#f6e6cf]/60 tracking-widest mb-2">SCROLL</div>
          <div className="w-6 h-10 border-2 border-[#f6e6cf]/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#f5d07a] rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage2;
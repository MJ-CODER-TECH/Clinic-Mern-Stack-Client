import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import dentalImg from "../assets/Image.png";

const LandingPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener("scroll", handleScroll);
    setLoaded(true);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById("services-section");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out"
        style={{ 
          backgroundImage: `url(${dentalImg})`,
          transform: `scale(${1 + scrollY * 0.0002}) translateY(${scrollY * 0.2}px)`,
          filter: loaded ? 'brightness(0.9)' : 'brightness(0.7)'
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#9b593c]/30 via-[#7a472f]/40 to-black/50" />
      
      {/* Animated Mesh Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#9b593c] rounded-full mix-blend-soft-light filter blur-3xl animate-pulse" 
             style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7a472f] rounded-full mix-blend-soft-light filter blur-3xl animate-pulse" 
             style={{ animationDelay: '2s' }} />
      </div>

      {/* Navbar with scroll effect */}
      <div className={`relative z-50 transition-all duration-500 ${scrollY > 50 ? 'backdrop-blur-md bg-white/5' : ''}`}>
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 xl:px-24">
          <div className={`max-w-3xl transition-all duration-1000 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Subtitle */}
            <div className="flex items-center space-x-3 mb-6 md:mb-8">
              <div className="w-12 h-px bg-white/60"></div>
              <span className="text-white/80 font-light tracking-widest text-sm md:text-base uppercase">
                Premium Dental Clinic
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-white font-serif leading-none mb-6 md:mb-8">
              <span className="block text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-light">
                Gentle
              </span>
              <span className="block text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] font-bold">
                Dental Care
              </span>
            </h1>

            {/* Description */}
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-light max-w-2xl mb-10 md:mb-12 leading-relaxed">
              Experience premium dental care with state-of-the-art technology 
              and compassionate specialists dedicated to your perfect smile.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <button 
                onClick={scrollToServices}
                className="group relative px-8 md:px-10 py-4 md:py-5 bg-[#9b593c] text-white rounded-full font-semibold text-lg md:text-xl transition-all duration-300 hover:bg-[#7a472f] hover:scale-105 hover:shadow-2xl hover:shadow-[#9b593c]/30 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Explore Our Services
                  <svg className="w-5 h-5 ml-3 transform transition-transform duration-300 group-hover:translate-x-2" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24" 
                       xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" 
                          strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#9b593c] to-[#7a472f] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>

              <button className="group px-8 md:px-10 py-4 md:py-5 bg-transparent border-2 border-white/40 text-white rounded-full font-semibold text-lg md:text-xl transition-all duration-300 hover:border-white hover:bg-white/10 hover:scale-105 active:scale-95">
                <span className="flex items-center justify-center">
                  Book Consultation
                  <svg className="w-5 h-5 ml-3 transform transition-transform duration-300 group-hover:rotate-12" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24" 
                       xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" 
                          strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              </button>
            </div>

            {/* Stats Bar */}
            <div className="mt-16 md:mt-20 pt-8 border-t border-white/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {[
                  { value: "5000+", label: "Happy Patients" },
                  { value: "20+", label: "Expert Doctors" },
                  { value: "15+", label: "Years Experience" },
                  { value: "99%", label: "Success Rate" }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {stat.value}
                    </div>
                    <div className="text-white/70 text-sm md:text-base">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <button 
          onClick={scrollToServices}
          className="group animate-bounce flex flex-col items-center text-white/70 hover:text-white transition-colors"
        >
          <span className="text-sm mb-2 tracking-wider">SCROLL</span>
          <svg className="w-6 h-6 transform transition-transform group-hover:scale-110" 
               fill="none" stroke="currentColor" viewBox="0 0 24 24" 
               xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" 
                  strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-10 hidden lg:block">
        <div className="bg-white/10 backdrop-blur-sm rounded-full p-4 animate-float" 
             style={{ animationDelay: '0.5s' }}>
          <div className="w-3 h-3 bg-[#9b593c] rounded-full"></div>
        </div>
      </div>
      
      <div className="absolute bottom-1/3 left-10 hidden lg:block">
        <div className="bg-white/10 backdrop-blur-sm rounded-full p-3 animate-float" 
             style={{ animationDelay: '1.5s' }}>
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

// Add custom animations to your global CSS or tailwind.config.js
const globalStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
`;

export default LandingPage;
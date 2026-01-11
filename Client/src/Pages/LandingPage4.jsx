import React, { useState } from 'react';
import { FiInstagram, FiTwitter, FiLinkedin, FiMail, FiArrowRight, FiStar, FiAward, FiClock, FiSmile } from 'react-icons/fi';
import { FaTooth, FaTeeth, FaTeethOpen, FaUserMd, FaStethoscope, FaHeartbeat } from 'react-icons/fa';

const OurSpecialists = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const specialists = [
    {
      id: 1,
      name: "Dr. John Smith",
      title: "Orthodontics Specialist",
      experience: "15+ Years",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Specialized in advanced orthodontic treatments including Invisalign, braces, and smile correction.",
      specialties: ["Invisalign", "Braces", "Smile Design", "Jaw Alignment"],
      rating: 4.9,
      patients: "2000+",
      icon: <FaTeeth className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-400"
    },
    {
      id: 2,
      name: "Dr. David Kim",
      title: "Endodontics Specialist",
      experience: "12+ Years",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Expert in root canal treatments and saving natural teeth with advanced microsurgical techniques.",
      specialties: ["Root Canal", "Retreatment", "Apicoectomy", "Trauma Care"],
      rating: 4.8,
      patients: "1500+",
      icon: <FaTooth className="w-6 h-6" />,
      color: "from-emerald-500 to-teal-400"
    },
    {
      id: 3,
      name: "Dr. Sarah Lee",
      title: "Periodontics Specialist",
      experience: "18+ Years",
      image: "https://images.unsplash.com/photo-1594824434340-7e7dfc37cabb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Advanced gum disease treatment specialist with expertise in dental implants and cosmetic periodontal surgery.",
      specialties: ["Gum Surgery", "Dental Implants", "Bone Grafting", "Cosmetic Periodontics"],
      rating: 4.9,
      patients: "3000+",
      icon: <FaTeethOpen className="w-6 h-6" />,
      color: "from-purple-500 to-pink-400"
    },
    {
      id: 4,
      name: "Dr. Steven Lee",
      title: "Cosmetic Dentistry",
      experience: "10+ Years",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Transforming smiles with advanced cosmetic dentistry including veneers, whitening, and smile makeovers.",
      specialties: ["Veneers", "Whitening", "Smile Makeovers", "Digital Smile Design"],
      rating: 4.7,
      patients: "1800+",
      icon: <FiSmile className="w-6 h-6" />, // Changed from FaToothbrush to FiSmile
      color: "from-amber-500 to-orange-400"
    },
    {
      id: 5,
      name: "Dr. Michael Chen",
      title: "Oral Surgery",
      experience: "20+ Years",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Leading oral surgeon specializing in wisdom teeth removal, dental implants, and complex extractions.",
      specialties: ["Wisdom Teeth", "Dental Implants", "Bone Grafts", "Facial Trauma"],
      rating: 4.9,
      patients: "5000+",
      icon: <FaUserMd className="w-6 h-6" />,
      color: "from-red-500 to-rose-400"
    },
    {
      id: 6,
      name: "Dr. Emily Taylor",
      title: "Pediatric Dentistry",
      experience: "8+ Years",
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Dedicated to children's dental health with gentle care and advanced pediatric dental treatments.",
      specialties: ["Children's Care", "Preventive Dentistry", "Behavior Management", "Special Needs"],
      rating: 4.8,
      patients: "1200+",
      icon: <FaHeartbeat className="w-6 h-6" />,
      color: "from-green-500 to-emerald-400"
    }
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-gray-50 via-white to-[#fef8f5] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#9b593c]/5 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#9b593c]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#7a472f]/10 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(155, 89, 60, 0.1) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#9b593c]/10 rounded-full mb-6">
            <FiStar className="w-4 h-4 text-[#9b593c]" />
            <span className="text-sm font-semibold text-[#9b593c] uppercase tracking-wider">Expert Team</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Meet Our <span className="text-[#9b593c]">Specialists</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Our team of board-certified dental specialists combines years of experience with cutting-edge technology to provide exceptional care.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center transform transition-all duration-300 hover:scale-105">
            <div className="text-3xl font-bold text-[#9b593c] mb-2">50+</div>
            <div className="text-gray-600">Years Combined Experience</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center transform transition-all duration-300 hover:scale-105">
            <div className="text-3xl font-bold text-[#9b593c] mb-2">15K+</div>
            <div className="text-gray-600">Happy Patients</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center transform transition-all duration-300 hover:scale-105">
            <div className="text-3xl font-bold text-[#9b593c] mb-2">98%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center transform transition-all duration-300 hover:scale-105">
            <div className="text-3xl font-bold text-[#9b593c] mb-2">24/7</div>
            <div className="text-gray-600">Emergency Care</div>
          </div>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {specialists.map((specialist) => (
            <div
              key={specialist.id}
              className="relative group"
              onMouseEnter={() => setHoveredCard(specialist.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`
                absolute inset-0 rounded-3xl transition-all duration-500
                ${hoveredCard === specialist.id ? 'scale-105' : 'scale-100'}
              `}>
                <div className={`absolute inset-0 bg-gradient-to-br ${specialist.color} rounded-3xl opacity-10`}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent rounded-3xl"></div>
              </div>

              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 overflow-hidden">
                {/* Card Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <div className={`absolute inset-0 bg-gradient-to-br ${specialist.color} rounded-full`}></div>
                </div>

                {/* Specialist Image */}
                <div className="relative mb-6">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg mx-auto">
                    <img 
                      src={specialist.image} 
                      alt={specialist.name}
                      className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  
                  {/* Experience Badge */}
                  <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
                    <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full">
                      <FiAward className="w-4 h-4 text-white" />
                      <span className="text-xs font-bold text-white">{specialist.experience}</span>
                    </div>
                  </div>
                </div>

                {/* Specialist Info */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{specialist.name}</h3>
                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r ${specialist.color} rounded-full mb-3`}>
                    {specialist.icon}
                    <span className="text-sm font-semibold text-white">{specialist.title}</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {specialist.description}
                  </p>
                </div>

                {/* Rating & Patients */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} className={`w-4 h-4 ${i < Math.floor(specialist.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{specialist.rating}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold">{specialist.patients}</span> patients
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-6">
                  <div className="text-xs text-gray-500 uppercase font-semibold mb-3">Specialties</div>
                  <div className="flex flex-wrap gap-2">
                    {specialist.specialties.map((spec, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded-full border border-gray-200 transition-all duration-300 hover:bg-gray-100 hover:scale-105"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-4 mb-6">
                  <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-600 hover:bg-[#9b593c] hover:text-white transition-all duration-300 hover:scale-110">
                    <FiInstagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-600 hover:bg-[#9b593c] hover:text-white transition-all duration-300 hover:scale-110">
                    <FiLinkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-600 hover:bg-[#9b593c] hover:text-white transition-all duration-300 hover:scale-110">
                    <FiTwitter className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-600 hover:bg-[#9b593c] hover:text-white transition-all duration-300 hover:scale-110">
                    <FiMail className="w-4 h-4" />
                  </a>
                </div>

                {/* Book Button */}
                <button className={`
                  w-full py-3 rounded-full font-semibold transition-all duration-300
                  ${hoveredCard === specialist.id 
                    ? 'bg-gradient-to-r from-[#9b593c] to-[#7a472f] text-white shadow-lg transform scale-105' 
                    : 'bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }
                `}>
                  <span className="flex items-center justify-center gap-2">
                    Book Consultation
                    <FiArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#9b593c] to-[#7a472f]"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-1.2.1&auto=format&fit=crop&w=2400&q=80')] bg-cover bg-center opacity-10"></div>
          </div>
          
          <div className="relative z-10 p-8 md:p-12 lg:p-16 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Smile?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our specialists today and experience premium dental care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-[#9b593c] font-semibold rounded-full hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg">
                <span className="flex items-center justify-center gap-3">
                  <FiClock className="w-5 h-5" />
                  Book Appointment Now
                </span>
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <span className="flex items-center justify-center gap-3">
                  <FiMail className="w-5 h-5" />
                  Contact Our Team
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {[...Array(3)].map((_, i) => (
            <button
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'bg-[#9b593c] w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurSpecialists;
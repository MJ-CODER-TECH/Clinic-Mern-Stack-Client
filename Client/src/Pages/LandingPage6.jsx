import React, { useState } from 'react';
import { 
  FiSmile, 
  FiStar, 
  FiCheckCircle, 
  FiArrowRight, 
  FiCalendar,
  FiUsers,
  FiShield,
  FiHeart
} from 'react-icons/fi';
import { FaChild, FaUserGraduate, FaUserTie, FaTooth, FaStethoscope } from 'react-icons/fa';

const WhoWeHelp = () => {
  const [activeTab, setActiveTab] = useState('kids');

  const patientGroups = {
    kids: {
      title: "Children Dental Care",
      icon: <FaChild className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-400",
      image: "https://images.unsplash.com/photo-1624668430036-9d2d6bf5b4d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Children need special attention when it comes to dental care, as their teeth and jaws are still developing.",
      features: [
        "Early Dental Examinations",
        "Preventive Care & Sealants",
        "Gentle Treatment Approach",
        "Child-Friendly Environment",
        "Parental Guidance & Education"
      ],
      treatments: [
        "Baby Teeth Care",
        "Dental Sealants",
        "Fluoride Treatments",
        "Space Maintainers",
        "Orthodontic Assessments"
      ],
      ageRange: "0-12 Years",
      specialists: 3
    },
    teenagers: {
      title: "Teen Dental Solutions",
      icon: <FaUserGraduate className="w-8 h-8" />,
      color: "from-purple-500 to-pink-400",
      image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Teenagers may also need orthodontic treatment to correct bite issues or misaligned teeth.",
      features: [
        "Orthodontic Consultations",
        "Invisalign for Teens",
        "Sports Mouthguards",
        "Cosmetic Dentistry",
        "Wisdom Teeth Monitoring"
      ],
      treatments: [
        "Traditional Braces",
        "Clear Aligners",
        "Teeth Whitening",
        "Wisdom Teeth Evaluation",
        "Dental Trauma Care"
      ],
      ageRange: "13-19 Years",
      specialists: 4
    },
    adults: {
      title: "Adult Dental Care",
      icon: <FaUserTie className="w-8 h-8" />,
      color: "from-amber-500 to-orange-400",
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Adults may require various dental treatments, including prosthodontics, periodontics, and oral surgery.",
      features: [
        "Comprehensive Dental Exams",
        "Cosmetic Dentistry",
        "Restorative Treatments",
        "Periodontal Care",
        "Oral Surgery Procedures"
      ],
      treatments: [
        "Dental Implants",
        "Veneers & Crowns",
        "Root Canal Therapy",
        "Gum Disease Treatment",
        "Full Mouth Rehabilitation"
      ],
      ageRange: "20+ Years",
      specialists: 5
    },
    seniors: {
      title: "Senior Dental Health",
      icon: <FiHeart className="w-8 h-8" />,
      color: "from-emerald-500 to-teal-400",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Specialized dental care for seniors focusing on maintaining oral health and quality of life.",
      features: [
        "Denture Care & Adjustments",
        "Dry Mouth Solutions",
        "Oral Cancer Screenings",
        "Geriatric Dentistry",
        "Medication Management"
      ],
      treatments: [
        "Dentures & Partials",
        "Dental Implants for Seniors",
        "Root Surface Caries Treatment",
        "Periodontal Maintenance",
        "Oral Cancer Detection"
      ],
      ageRange: "65+ Years",
      specialists: 2
    }
  };

  const activeGroup = patientGroups[activeTab];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-gray-50 via-white to-[#fef8f5] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#9b593c]/5 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#9b593c]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#7a472f]/10 rounded-full blur-3xl"></div>
        
        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 border-2 border-[#9b593c] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border-2 border-[#7a472f] rounded-full"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#9b593c]/10 rounded-full mb-6">
            <FiUsers className="w-4 h-4 text-[#9b593c]" />
            <span className="text-sm font-semibold text-[#9b593c] uppercase tracking-wider">Comprehensive Care</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Who We <span className="text-[#9b593c]">Help?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            We provide specialized dental care for patients of all ages, with tailored treatments 
            designed for each stage of life.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { value: "10,000+", label: "Happy Kids", icon: <FaChild className="w-5 h-5" /> },
            { value: "8,500+", label: "Teen Smiles", icon: <FaUserGraduate className="w-5 h-5" /> },
            { value: "25,000+", label: "Adult Patients", icon: <FaUserTie className="w-5 h-5" /> },
            { value: "5,000+", label: "Senior Care", icon: <FiHeart className="w-5 h-5" /> }
          ].map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 text-center transform transition-all duration-300 hover:scale-105">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-[#9b593c]/10 to-[#7a472f]/10 rounded-xl mb-3">
                <div className="text-[#9b593c]">
                  {stat.icon}
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(patientGroups).map(([key, group]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`
                flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300
                ${activeTab === key 
                  ? `bg-gradient-to-r ${group.color} text-white shadow-xl transform scale-105` 
                  : 'bg-white text-gray-700 shadow-lg hover:shadow-xl hover:scale-105'
                }
              `}
            >
              <div className={`${activeTab === key ? 'text-white' : 'text-gray-600'}`}>
                {group.icon}
              </div>
              <span>{group.title}</span>
            </button>
          ))}
        </div>

        {/* Main Content Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Left Column - Information */}
          <div className="space-y-8">
            {/* Active Group Info */}
            <div className="relative">
              <div className={`absolute -inset-4 bg-gradient-to-r ${activeGroup.color} rounded-3xl opacity-10 blur-xl`}></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-3 bg-gradient-to-r ${activeGroup.color} rounded-xl text-white`}>
                        {activeGroup.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{activeGroup.title}</h3>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <FiUsers className="w-4 h-4" />
                            Age: {activeGroup.ageRange}
                          </span>
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <FaStethoscope className="w-4 h-4" />
                            {activeGroup.specialists} Specialists
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {activeGroup.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <FiCheckCircle className="w-5 h-5 text-green-500" />
                    Key Features
                  </h4>
                  <div className="space-y-3">
                    {activeGroup.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Treatments */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <FaTooth className="w-5 h-5 text-[#9b593c]" />
                    Common Treatments
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {activeGroup.treatments.map((treatment, index) => (
                      <span 
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-gray-50 to-white text-gray-700 rounded-full border border-gray-200 text-sm font-medium hover:border-[#9b593c] hover:text-[#9b593c] transition-all duration-300"
                      >
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-2xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <FiShield className="w-6 h-6" />
                Why Choose Our Specialized Care?
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FiStar className="w-4 h-4 text-yellow-300" />
                    <span className="font-medium">Age-Specific Expertise</span>
                  </div>
                  <p className="text-white/80 text-sm">Specialists trained for each age group</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FiStar className="w-4 h-4 text-yellow-300" />
                    <span className="font-medium">Advanced Technology</span>
                  </div>
                  <p className="text-white/80 text-sm">Latest equipment for precise treatment</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FiStar className="w-4 h-4 text-yellow-300" />
                    <span className="font-medium">Comfort-Focused</span>
                  </div>
                  <p className="text-white/80 text-sm">Pain-free and anxiety-reducing techniques</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FiStar className="w-4 h-4 text-yellow-300" />
                    <span className="font-medium">Preventive Approach</span>
                  </div>
                  <p className="text-white/80 text-sm">Focus on long-term dental health</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image & CTA */}
          <div className="space-y-8">
            {/* Image Section */}
            <div className="relative overflow-hidden rounded-3xl">
              <div className="absolute -inset-6 bg-gradient-to-tr from-[#9b593c]/20 to-[#7a472f]/20 rounded-3xl blur-3xl"></div>
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src={activeGroup.image} 
                  alt={activeGroup.title}
                  className="w-full h-96 object-cover transform transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-sm font-medium">Specialized Care for {activeGroup.title}</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">
                Schedule a Consultation
              </h4>
              <p className="text-gray-600 mb-6">
                Book a personalized consultation with our {activeGroup.ageRange} dental specialists.
              </p>
              
              <div className="space-y-4">
                <button className="w-full py-4 bg-gradient-to-r from-[#9b593c] to-[#7a472f] text-white font-semibold rounded-xl hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3">
                  <FiCalendar className="w-5 h-5" />
                  <span>Book {activeGroup.title} Consultation</span>
                  <FiArrowRight className="w-5 h-5" />
                </button>
                
                <div className="text-center text-gray-600 text-sm">
                  Or call us at <span className="font-semibold text-[#9b593c]">(480) 555-0103</span>
                </div>
              </div>

              {/* Quick Info */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{activeGroup.specialists}</div>
                    <div className="text-gray-600 text-sm">Dedicated Specialists</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">24/7</div>
                    <div className="text-gray-600 text-sm">Emergency Support</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Age Group Comparison */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
              <h5 className="font-semibold text-gray-900 mb-4">All Age Groups We Serve</h5>
              <div className="space-y-3">
                {Object.entries(patientGroups).map(([key, group]) => (
                  <div 
                    key={key}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 cursor-pointer ${activeTab === key ? 'bg-gradient-to-r from-gray-100 to-white border border-gray-300' : 'hover:bg-gray-50'}`}
                    onClick={() => setActiveTab(key)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${activeTab === key ? `bg-gradient-to-r ${group.color} text-white` : 'bg-gray-100 text-gray-600'}`}>
                        {group.icon}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{group.title}</div>
                        <div className="text-sm text-gray-600">{group.ageRange}</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {group.specialists} specialists
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#9b593c] to-[#7a472f]"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-1.2.1&auto=format&fit=crop&w=2400&q=80')] bg-cover bg-center opacity-10"></div>
          </div>
          
          <div className="relative z-10 p-8 md:p-12 lg:p-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <FiSmile className="w-10 h-10 text-white" />
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Every Smile Matters at Every Age
              </h3>
            </div>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              From your child's first tooth to senior dental care, we're here for every stage of life with expert, compassionate treatment.
            </p>
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#9b593c] font-semibold rounded-full hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg">
              <span>Start Your Dental Journey Today</span>
              <FiArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhoWeHelp;
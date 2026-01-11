import React, { useState } from 'react';
import { 
  FiCalendar, 
  FiClock, 
  FiCheckCircle, 
  FiUsers, 
  FiArrowRight, 
  FiStar, 
  FiMessageSquare,
  FiPhone,
  FiVideo
} from 'react-icons/fi';
import { FaTooth, FaStethoscope, FaUserMd } from 'react-icons/fa';

const FreeConsultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    concern: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Appointment booked:', formData);
    // Add your form submission logic here
  };

  const benefits = [
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: "Expert Consultation",
      description: "Meet with our board-certified dental specialists"
    },
    {
      icon: <FaStethoscope className="w-6 h-6" />,
      title: "Comprehensive Check-up",
      description: "Thorough dental examination and assessment"
    },
    {
      icon: <FiMessageSquare className="w-6 h-6" />,
      title: "Personalized Treatment Plan",
      description: "Customized dental care plan for your needs"
    },
    {
      icon: <FiCheckCircle className="w-6 h-6" />,
      title: "No Obligation",
      description: "Free consultation with no commitment required"
    }
  ];

  const services = [
    "Regular Check-ups",
    "Professional Cleanings",
    "Dental Fillings",
    "Root Canal Treatments",
    "Tooth Extractions",
    "Teeth Whitening",
    "Orthodontic Procedures",
    "Cosmetic Dentistry"
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-[#fef8f5] via-white to-gray-50 overflow-hidden">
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
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full mb-6">
            <span className="text-sm font-semibold text-white uppercase tracking-wider">Limited Time Offer</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6">
            Free <span className="text-[#9b593c]">Doctor Consultation</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Experience premium dental care with our complimentary consultation offer. 
            Get expert advice from our dental specialists at no cost.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Left Column - Benefits & Services */}
          <div className="space-y-12">
            {/* Benefits Cards */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
                Why Choose Our <span className="text-[#9b593c]">Free Consultation</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl group"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-[#9b593c]/10 to-[#7a472f]/10 rounded-xl mb-4 group-hover:from-[#9b593c]/20 group-hover:to-[#7a472f]/20">
                      <div className="text-[#9b593c]">
                        {benefit.icon}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Services Included */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-1 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full"></div>
                <h3 className="text-xl font-semibold text-gray-900">Services Included</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {services.map((service, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-xl p-3 border border-gray-200 group hover:border-[#9b593c] hover:bg-white transition-all duration-300"
                  >
                    <FiCheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-3xl p-8 text-white">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">5000+</div>
                  <div className="text-white/80 text-sm">Free Consultations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">98%</div>
                  <div className="text-white/80 text-sm">Satisfaction Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">24/7</div>
                  <div className="text-white/80 text-sm">Available Slots</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Appointment Form */}
          <div className="relative">
            <div className="sticky top-8">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                {/* Form Header */}
                <div className="bg-gradient-to-r from-[#9b593c] to-[#7a472f] p-8 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">Book Your Free Consultation</h3>
                      <p className="text-white/90 mt-1">No cost, no obligation</p>
                    </div>
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <FaUserMd className="w-7 h-7" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <FiStar className="w-4 h-4 text-yellow-300" />
                      <span className="text-sm">4.9/5 Rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiClock className="w-4 h-4" />
                      <span className="text-sm">30 Min Session</span>
                    </div>
                  </div>
                </div>

                {/* Form Content */}
                <div className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Time *
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300"
                        >
                          <option value="">Select Time</option>
                          <option value="09:00">09:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="15:00">03:00 PM</option>
                          <option value="16:00">04:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dental Concern
                      </label>
                      <textarea
                        name="concern"
                        value={formData.concern}
                        onChange={handleChange}
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300 resize-none"
                        placeholder="Briefly describe your dental concern..."
                      ></textarea>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="terms"
                          required
                          className="w-4 h-4 text-[#9b593c] border-gray-300 rounded focus:ring-[#9b593c]"
                        />
                        <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                          I agree to the terms and privacy policy
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-[#9b593c] to-[#7a472f] text-white font-semibold rounded-xl hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
                    >
                      <FiCalendar className="w-5 h-5" />
                      <span>Get Free Appointment</span>
                      <FiArrowRight className="w-5 h-5" />
                    </button>
                  </form>

                  {/* Contact Options */}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <p className="text-center text-gray-600 mb-4">Or contact us directly</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-xl hover:border-[#9b593c] hover:bg-gray-50 transition-all duration-300 group">
                        <FiPhone className="w-4 h-4 text-gray-600 group-hover:text-[#9b593c]" />
                        <span className="text-gray-700 group-hover:text-[#9b593c] font-medium">Call Now</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-xl hover:border-[#9b593c] hover:bg-gray-50 transition-all duration-300 group">
                        <FiVideo className="w-4 h-4 text-gray-600 group-hover:text-[#9b593c]" />
                        <span className="text-gray-700 group-hover:text-[#9b593c] font-medium">Video Call</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-gradient-to-r from-white to-gray-50 rounded-3xl p-8 md:p-12 border border-gray-200">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              What Our Patients Say
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hear from those who've experienced our free consultation service
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Johnson",
                text: "The free consultation was incredibly helpful. Dr. Smith took the time to explain everything in detail.",
                rating: 5
              },
              {
                name: "Michael Chen",
                text: "No pressure, just expert advice. I got a clear treatment plan and felt completely comfortable.",
                rating: 5
              },
              {
                name: "Emily Rodriguez",
                text: "Best dental consultation I've ever had. The team is professional and genuinely cares about patients.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="text-gray-900 font-semibold">{testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreeConsultation;
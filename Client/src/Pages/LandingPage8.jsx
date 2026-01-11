import React, { useState } from 'react';
import { 
  FiCalendar, 
  FiChevronRight, 
  FiMapPin, 
  FiPhone, 
  FiMail, 
  FiClock,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiYoutube,
  FiCheckCircle,
  FiStar
} from 'react-icons/fi';
import { FaTooth, FaStethoscope, FaUserMd, FaTeeth } from 'react-icons/fa';

const FooterAppointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    service: '',
    type: 'in-person'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Appointment booked:', formData);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: '',
        service: '',
        type: 'in-person'
      });
    }, 3000);
  };

  const services = [
    { id: 'fillings', name: 'Dental Fillings', icon: <FaTooth className="w-4 h-4" /> },
    { id: 'root-canal', name: 'Root Canal Treatment', icon: <FaStethoscope className="w-4 h-4" /> },
    { id: 'extraction', name: 'Tooth Extraction', icon: <FaTeeth className="w-4 h-4" /> },
    { id: 'implants', name: 'Dental Implants', icon: <FaUserMd className="w-4 h-4" /> },
    { id: 'cleaning', name: 'Teeth Cleaning', icon: <FaTooth className="w-4 h-4" /> },
    { id: 'whitening', name: 'Teeth Whitening', icon: <FaTeeth className="w-4 h-4" /> }
  ];

  const quickLinks = [
    { label: 'Services', links: ['Dental fillings', 'Root canal treatment', 'Tooth extraction', 'Dental implants'] },
    { label: 'Doctors', links: ['Dr. John Smith', 'Dr. Sarah Lee', 'Dr. Michael Chen', 'Dr. Emily Taylor'] },
    { label: 'Reviews', links: ['Patient Stories', 'Before & After', 'Testimonials', 'Success Rates'] },
    { label: 'Contact', links: ['Free Consultation', 'Emergency Care', 'Appointments', 'Location'] }
  ];

  const socialLinks = [
    { icon: <FiTwitter className="w-5 h-5" />, label: 'Twitter', url: '#' },
    { icon: <FiFacebook className="w-5 h-5" />, label: 'Facebook', url: '#' },
    { icon: <FiInstagram className="w-5 h-5" />, label: 'Instagram', url: '#' },
    { icon: <FiLinkedin className="w-5 h-5" />, label: 'LinkedIn', url: '#' },
    { icon: <FiYoutube className="w-5 h-5" />, label: 'YouTube', url: '#' }
  ];

  return (
    <div className="relative w-full bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#9b593c]/10 to-transparent"></div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#9b593c]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#7a472f]/5 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.1) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      <div className="relative z-10">
        {/* Top Appointment Section */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full mb-8 shadow-lg">
                  <FiStar className="w-4 h-4 text-white" />
                  <span className="text-sm font-semibold text-white uppercase tracking-wider">Limited Time Offer</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                  Book Your <span className="text-[#f5d07a]">Appointment</span> <br />Today
                </h2>
                <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                  Experience premium dental care with our board-certified specialists. 
                  Schedule your visit now and take the first step towards a perfect, healthy smile.
                </p>
              </div>

              {/* Benefits */}
              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FiCheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg mb-1">Free Consultation</div>
                    <div className="text-gray-400 text-sm">Comprehensive first visit assessment</div>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FiClock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg mb-1">24/7 Emergency</div>
                    <div className="text-gray-400 text-sm">Immediate dental care available</div>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FaUserMd className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg mb-1">Expert Specialists</div>
                    <div className="text-gray-400 text-sm">Board-certified dental doctors</div>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FiCheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg mb-1">Modern Equipment</div>
                    <div className="text-gray-400 text-sm">Latest dental technology</div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="pt-10 border-t border-white/10">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="flex items-center gap-4 group">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <FiPhone className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute -inset-2 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Call Us 24/7</div>
                      <div className="text-2xl font-bold text-white">(480) 555-0103</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <FiMail className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute -inset-2 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Email Address</div>
                      <div className="text-2xl font-bold text-white">care@gentledental.com</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Appointment Form */}
            <div className="relative">
              <div className="sticky top-8">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden ">
                  {/* Form Header */}
                  <div className="bg-gradient-to-r from-[#9b593c] via-[#8a4f35] to-[#7a472f] p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                    <div className="relative z-10">
                      <h3 className="text-2xl md:text-3xl font-bold mb-3">Get Appointment Now</h3>
                      <p className="text-white/90 text-lg">Fill the form below to schedule your visit</p>
                    </div>
                  </div>

                  {/* Success Message */}
                  {isSubmitted && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 text-center border-b border-green-100">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                          <FiCheckCircle className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-800 mb-1">Appointment Booked!</div>
                          <p className="text-green-600">We'll contact you shortly to confirm your appointment.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Form Content */}
                  <div className="p-8 bg-gradient-to-b from-gray-50 to-white">
                    <form onSubmit={handleSubmit} className="space-y-6">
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
                          className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300 placeholder:text-gray-400 shadow-sm"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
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
                            className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300 placeholder:text-gray-400 shadow-sm"
                            placeholder="+1 (555) 123-4567"
                          />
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
                            className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300 placeholder:text-gray-400 shadow-sm"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Preferred Date *
                          </label>
                          <div className="relative">
                            <input
                              type="date"
                              name="date"
                              value={formData.date}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300 shadow-sm"
                            />
                            <FiCalendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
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
                            className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300 shadow-sm appearance-none"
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
                          Select Service
                        </label>
                        <div className="relative">
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-[#9b593c] focus:border-transparent transition-all duration-300 shadow-sm appearance-none"
                          >
                            <option value="">Select a service</option>
                            {services.map((service) => (
                              <option key={service.id} value={service.id}>
                                {service.name}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                            <FaTooth className="w-4 h-4 text-gray-400" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          Appointment Type
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                          <label className={`flex flex-col items-center justify-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${formData.type === 'online' ? 'border-[#9b593c] bg-gradient-to-b from-[#9b593c]/5 to-transparent shadow-md' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
                            <input
                              type="radio"
                              name="type"
                              value="online"
                              checked={formData.type === 'online'}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <FiMail className={`w-6 h-6 ${formData.type === 'online' ? 'text-[#9b593c]' : 'text-gray-400'}`} />
                            <div className="text-center">
                              <div className={`font-semibold ${formData.type === 'online' ? 'text-[#9b593c]' : 'text-gray-700'}`}>Online</div>
                              <div className="text-xs text-gray-500">Video Consultation</div>
                            </div>
                          </label>
                          <label className={`flex flex-col items-center justify-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${formData.type === 'in-person' ? 'border-[#9b593c] bg-gradient-to-b from-[#9b593c]/5 to-transparent shadow-md' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
                            <input
                              type="radio"
                              name="type"
                              value="in-person"
                              checked={formData.type === 'in-person'}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <FiMapPin className={`w-6 h-6 ${formData.type === 'in-person' ? 'text-[#9b593c]' : 'text-gray-400'}`} />
                            <div className="text-center">
                              <div className={`font-semibold ${formData.type === 'in-person' ? 'text-[#9b593c]' : 'text-gray-700'}`}>In-person</div>
                              <div className="text-xs text-gray-500">Clinic Visit</div>
                            </div>
                          </label>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-[#9b593c] via-[#8a4f35] to-[#7a472f] text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl group"
                      >
                        <FiCalendar className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                        <span className="text-lg">Book Appointment Now</span>
                        <FiChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                      </button>

                      <div className="text-center pt-4 border-t border-gray-100">
                        <p className="text-sm text-gray-500">
                          By booking, you agree to our <a href="#" className="text-[#9b593c] font-medium hover:underline">terms & conditions</a>
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <div className="border-t border-white/10 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-16 mb-16">
              {/* Logo & Description */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-xl flex items-center justify-center shadow-lg">
                      <FaTooth className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -inset-3 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-xl blur-xl opacity-30"></div>
                  </div>
                  <div>
                    <span className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Gentle Dental</span>
                    <p className="text-gray-400 text-sm mt-1">Since 2005</p>
                  </div>
                </div>
                <p className="text-gray-400 mb-8 max-w-md text-lg leading-relaxed">
                  Providing exceptional dental care with compassion, cutting-edge technology, and a patient-first approach.
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="w-12 h-12 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-[#9b593c] hover:to-[#7a472f] hover:scale-110 hover:shadow-xl transition-all duration-300 border border-gray-800 group"
                      aria-label={social.label}
                    >
                      <div className="group-hover:scale-110 transition-transform duration-300">
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              {quickLinks.map((section, index) => (
                <div key={index}>
                  <h4 className="text-xl font-bold text-white mb-8 pb-3 border-b border-white/10 relative">
                    {section.label}
                    <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-[#9b593c] to-[#7a472f]"></span>
                  </h4>
                  <ul className="space-y-4">
                    {section.links.map((link, idx) => (
                      <li key={idx}>
                        <a 
                          href="#" 
                          className="text-gray-400 hover:text-[#f5d07a] transition-all duration-300 flex items-center gap-3 group"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-[#9b593c] to-[#7a472f] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          <span className="group-hover:translate-x-2 transition-transform duration-300">{link}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Footer */}
            <div className="pt-10 border-t border-white/10">
              <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
                <div className="text-gray-400 text-lg">
                  © {new Date().getFullYear()} <span className="font-bold text-white">Gentle Dental</span>. All Rights Reserved.
                </div>
                
                <div className="flex items-center gap-8">
                  <a href="#" className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-105 font-medium">
                    Terms & Conditions
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-105 font-medium">
                    Privacy Policy
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-105 font-medium">
                    Cookie Policy
                  </a>
                </div>

                <div className="flex items-center gap-6 bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-3 rounded-full border border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-30"></div>
                    </div>
                    <span className="text-white font-medium">Open Now</span>
                  </div>
                  <div className="text-gray-400 text-sm">
                    Mon-Fri: 8AM-8PM • Sat-Sun: 9AM-6PM
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Floating Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <a
            href="tel:4805550103"
            className="flex items-center gap-4 bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white px-8 py-5 rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95 transition-all duration-300 group animate-pulse"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <FiPhone className="w-5 h-5 text-white" />
              </div>
              <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-20"></div>
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold tracking-wider">EMERGENCY</div>
              <div className="text-xl font-bold">Call Now</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FooterAppointment;
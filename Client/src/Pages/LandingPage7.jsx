import React, { useState, useEffect } from 'react';
import { 
  FiStar, 
  FiChevronLeft, 
  FiChevronRight, 
  FiUser, 
  FiCalendar,
  FiMessageSquare,
  FiThumbsUp,
  FiShare2
} from 'react-icons/fi';
import { FaTooth, FaTeeth, FaTeethOpen, FaUserMd, FaQuoteLeft } from 'react-icons/fa';

const PatientReviews = () => {
  const [activeReview, setActiveReview] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      treatment: "Root Canal Treatment",
      specialty: "Endodontics",
      rating: 5,
      date: "2 weeks ago",
      content: "I was nervous about getting a root canal, but Dr. Smith was very gentle and made sure I was comfortable throughout the entire procedure. I would definitely recommend this practice to anyone.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: 24,
      shares: 8,
      icon: <FaTooth className="w-5 h-5" />
    },
    {
      id: 2,
      name: "Michael Chen",
      treatment: "Invisalign Treatment",
      specialty: "Orthodontics",
      rating: 5,
      date: "1 month ago",
      content: "The orthodontic team transformed my smile with Invisalign. Professional, attentive, and incredible results. Worth every penny!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: 31,
      shares: 12,
      icon: <FaTeeth className="w-5 h-5" />
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      treatment: "Gum Treatment",
      specialty: "Periodontics",
      rating: 5,
      date: "3 weeks ago",
      content: "After years of gum issues, Dr. Lee's periodontal treatment changed my life. Pain-free, effective, and the staff is amazing.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: 19,
      shares: 6,
      icon: <FaTeethOpen className="w-5 h-5" />
    },
    {
      id: 4,
      name: "David Wilson",
      treatment: "Dental Implants",
      specialty: "Oral Surgery",
      rating: 5,
      date: "2 months ago",
      content: "Got three dental implants here. The process was smooth, recovery was quick, and the results are perfect. Highly skilled surgeons!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: 42,
      shares: 15,
      icon: <FaUserMd className="w-5 h-5" />
    },
    {
      id: 5,
      name: "Jennifer Park",
      treatment: "Teeth Whitening",
      specialty: "Cosmetic Dentistry",
      rating: 5,
      date: "1 week ago",
      content: "Professional teeth whitening gave me the confidence boost I needed. Quick, painless, and stunning results!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: 28,
      shares: 10,
      icon: <FaTeeth className="w-5 h-5" />
    },
    {
      id: 6,
      name: "Robert Taylor",
      treatment: "Full Mouth Restoration",
      specialty: "Prosthodontics",
      rating: 5,
      date: "3 months ago",
      content: "After a car accident, they restored my entire smile. The care, attention to detail, and final result exceeded all expectations.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: 37,
      shares: 14,
      icon: <FaTooth className="w-5 h-5" />
    }
  ];

  const stats = [
    { value: "1800+", label: "Total Reviews", color: "from-blue-500 to-cyan-400" },
    { value: "4.9/5", label: "Average Rating", color: "from-green-500 to-emerald-400" },
    { value: "98%", label: "Recommendation Rate", color: "from-purple-500 to-pink-400" },
    { value: "15K+", label: "Happy Patients", color: "from-amber-500 to-orange-400" }
  ];

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      nextReview();
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, activeReview]);

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <FiStar 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-gray-50 via-white to-[#fef8f5] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#9b593c]/5 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#9b593c]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#7a472f]/10 rounded-full blur-3xl"></div>
        
        {/* Quote Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
            <FaQuoteLeft className="w-48 h-48 text-[#9b593c]" /> {/* Changed from FiQuote to FaQuoteLeft */}
          </div>
          <div className="absolute bottom-1/4 right-1/4 transform translate-x-1/2 translate-y-1/2">
            <FaQuoteLeft className="w-48 h-48 text-[#7a472f]" /> {/* Changed from FiQuote to FaQuoteLeft */}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#9b593c]/10 rounded-full mb-6">
            <FiStar className="w-4 h-4 text-[#9b593c]" />
            <span className="text-sm font-semibold text-[#9b593c] uppercase tracking-wider">Patient Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="text-[#9b593c]">1800+</span> Reviews
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Hear what our patients have to say about their dental care experience
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="relative group">
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-300`}></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Review Section */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {/* Left Column - Review Carousel */}
          <div className="lg:col-span-2">
            <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/50">
              {/* Active Review */}
              <div className="p-8 md:p-12">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex">
                        {renderStars(reviews[activeReview].rating)}
                      </div>
                      <span className="text-sm text-gray-600 ml-2">{reviews[activeReview].date}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                      {reviews[activeReview].name}
                    </h3>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#9b593c]/10 to-[#7a472f]/10 rounded-full">
                        {reviews[activeReview].icon}
                        <span className="text-sm font-semibold text-[#9b593c]">{reviews[activeReview].specialty}</span>
                      </div>
                      <span className="text-gray-600">•</span>
                      <span className="text-gray-700">{reviews[activeReview].treatment}</span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                      <img 
                        src={reviews[activeReview].image} 
                        alt={reviews[activeReview].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Review Content */}
                <div className="relative">
                  <FaQuoteLeft className="absolute -top-6 -left-6 w-12 h-12 text-[#9b593c]/20" /> {/* Changed from FiQuote to FaQuoteLeft */}
                  <p className="text-lg text-gray-700 leading-relaxed mb-8 pl-6">
                    "{reviews[activeReview].content}"
                  </p>
                </div>

                {/* Review Actions */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-[#9b593c] transition-colors duration-300">
                      <FiThumbsUp className="w-5 h-5" />
                      <span className="text-sm font-medium">{reviews[activeReview].likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-[#9b593c] transition-colors duration-300">
                      <FiShare2 className="w-5 h-5" />
                      <span className="text-sm font-medium">{reviews[activeReview].shares}</span>
                    </button>
                  </div>
                  <button className="px-6 py-2 bg-gradient-to-r from-[#9b593c]/10 to-[#7a472f]/10 text-[#9b593c] font-semibold rounded-full hover:from-[#9b593c]/20 hover:to-[#7a472f]/20 transition-all duration-300">
                    Read Full Story
                  </button>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between px-8 py-6 bg-gray-50/50 border-t border-gray-200">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={prevReview}
                    className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <FiChevronLeft className="w-5 h-5 text-gray-700" />
                  </button>
                  <button 
                    onClick={nextReview}
                    className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <FiChevronRight className="w-5 h-5 text-gray-700" />
                  </button>
                  <div className="flex items-center gap-2">
                    {reviews.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveReview(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeReview ? 'bg-[#9b593c] w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Auto-play</span>
                  <button 
                    onClick={() => setAutoPlay(!autoPlay)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${autoPlay ? 'bg-[#9b593c]' : 'bg-gray-300'}`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${autoPlay ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - More Reviews */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-gray-900 mb-4">Recent Reviews</h4>
            {reviews.slice(0, 4).map((review, index) => (
              <div 
                key={review.id}
                className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 cursor-pointer hover:shadow-xl hover:scale-105 ${activeReview === index ? 'border-[#9b593c] shadow-lg' : 'border-gray-200 hover:border-[#9b593c]'}`}
                onClick={() => setActiveReview(index)}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={review.image} 
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    <h5 className="font-semibold text-gray-900">{review.name}</h5>
                    <p className="text-sm text-gray-600">{review.specialty}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm line-clamp-2 mb-3">"{review.content}"</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{review.date}</span>
                  <div className="flex items-center gap-2">
                    <FiThumbsUp className="w-4 h-4" />
                    <span>{review.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Reviews Grid */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">All Patient Stories</h3>
            <button className="px-6 py-3 bg-gradient-to-r from-[#9b593c] to-[#7a472f] text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300">
              View All 1800+ Reviews
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.name}</h4>
                        <p className="text-sm text-gray-600">{review.treatment}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm mb-4 line-clamp-3">"{review.content}"</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <FiCalendar className="w-4 h-4" />
                      {review.date}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <FiThumbsUp className="w-4 h-4" />
                        {review.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiMessageSquare className="w-4 h-4" />
                        12
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
                  <div className="inline-flex items-center gap-2 px-4 py-1 bg-gradient-to-r from-[#9b593c]/10 to-[#7a472f]/10 rounded-full">
                    {review.icon}
                    <span className="text-sm font-medium text-[#9b593c]">{review.specialty}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#9b593c] to-[#7a472f]"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=2400&q=80')] bg-cover bg-center opacity-10"></div>
          </div>
          
          <div className="relative z-10 p-8 md:p-12 lg:p-16 text-center">
            <div className="flex flex-col items-center gap-4 mb-8">
              <FaQuoteLeft className="w-12 h-12 text-white/50" /> {/* Changed from FiQuote to FaQuoteLeft */}
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Join Our Family of Happy Patients
              </h3>
            </div>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Experience the exceptional dental care that our patients rave about. 
              Schedule your appointment today and see why we have 1800+ 5-star reviews.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-[#9b593c] font-semibold rounded-full hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-3">
                <FiCalendar className="w-5 h-5" />
                Book Your Appointment
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3">
                <FiMessageSquare className="w-5 h-5" />
                Leave Your Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientReviews;
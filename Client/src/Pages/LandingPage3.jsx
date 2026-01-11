import React, { useState, useEffect, useRef } from 'react'
import OurServicesSlider from '../components/OurServicesSlider'
import { FiChevronRight, FiClock, FiStar, FiCheck, FiArrowRight, FiCalendar, FiImage } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

const LandingPage3 = () => {
  const [activeSection, setActiveSection] = useState('dental-fillings');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  
  const services = [
    {
      id: 'dental-fillings',
      title: 'Dental Fillings',
      icon: '🦷',
      description: 'It includes regular check-ups, cleanings, fillings, root canals, extractions, and cosmetic procedures like teeth whitening and orthodontics.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80',
      fullDetails: 'Dental fillings are used to restore teeth damaged by decay back to their normal function and shape. When a dentist gives you a filling, they first remove the decayed tooth material, clean the affected area, and then fill the cleaned-out cavity with a filling material. This helps prevent further decay by closing off spaces where bacteria can enter. Modern fillings include composite resins that match tooth color, porcelain, and gold alloys.',
      features: [
        'Composite Resin Fillings',
        'Ceramic & Porcelain',
        'Gold & Amalgam Options',
        'Tooth-Colored Materials',
        'Minimally Invasive'
      ],
      duration: '30-60 mins',
      successRate: '98%'
    },
    {
      id: 'teeth-whitening',
      title: 'Teeth Whitening',
      icon: '✨',
      description: 'Professional teeth whitening services to brighten your smile safely and effectively.',
      image: 'https://images.unsplash.com/photo-162179148c5-21eb47df42b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80',
      fullDetails: 'Teeth whitening is a cosmetic dental procedure that lightens teeth and helps remove stains and discoloration. Professional whitening is the most common and effective method, using higher concentration whitening agents than over-the-counter products. The process is safe when done by a dental professional and can significantly improve the appearance of your smile. Results can last from several months up to three years, depending on your habits.',
      features: [
        'In-Office Whitening',
        'Take-Home Kits',
        'LED Accelerated',
        'Custom Trays',
        'Sensitivity Protection'
      ],
      duration: '60-90 mins',
      successRate: '95%'
    },
    {
      id: 'oral-surgery',
      title: 'Oral Surgery',
      icon: '⚕️',
      description: 'Surgical procedures including extractions, implants, and corrective jaw surgery.',
      image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80',
      fullDetails: 'Oral surgery includes a range of surgical procedures performed in or around your mouth and jaw, typically by a dental specialist. Common oral surgeries include tooth extractions (especially wisdom teeth), dental implants, corrective jaw surgery, periodontal surgery, and treatment of facial injuries. These procedures can address functional issues, relieve pain, or improve appearance. Modern oral surgery techniques minimize discomfort and promote faster healing.',
      features: [
        'Wisdom Teeth Removal',
        'Dental Implants',
        'Bone Grafting',
        'Corrective Jaw Surgery',
        'Sedation Options'
      ],
      duration: '60-180 mins',
      successRate: '99%'
    }
  ];

  const activeService = services.find(service => service.id === activeSection);

  const handleSectionChange = (id) => {
    if (id === activeSection || isTransitioning) return;
    
    setIsTransitioning(true);
    setActiveSection(id);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovered) {
        const currentIndex = services.findIndex(s => s.id === activeSection);
        const nextIndex = (currentIndex + 1) % services.length;
        handleSectionChange(services[nextIndex].id);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [activeSection, isHovered]);

  return (
    <div 
      className='relative w-full min-h-screen bg-gradient-to-b from-gray-50 via-white to-[#fef8f5] overflow-hidden'
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#9b593c]/5 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#9b593c]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#7a472f]/10 rounded-full blur-3xl"></div>
      </div>

      <OurServicesSlider />
      
      <div className='relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-20 lg:py-28'>
        {/* Header */}
        <div className='text-center mb-16 md:mb-20'>
          <div className='inline-flex items-center gap-2 px-4 py-2 bg-[#9b593c]/10 rounded-full mb-6'>
            <FiStar className='w-4 h-4 text-[#9b593c]' />
            <span className='text-sm font-semibold text-[#9b593c] uppercase tracking-wider'>Premium Services</span>
          </div>
          <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6'>
            Advanced <span className='text-[#9b593c]'>Dental Solutions</span>
          </h2>
          <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto'>
            Experience cutting-edge dental care with our comprehensive range of specialized services
          </p>
        </div>

        {/* Services Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16 md:mb-24'>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={false}
              animate={{
                scale: activeSection === service.id ? 1.02 : 1,
                transition: { duration: 0.5 }
              }}
              className={`
                relative group cursor-pointer overflow-hidden rounded-3xl
                ${activeSection === service.id ? 'lg:col-span-2' : ''}
                ${isTransitioning ? 'pointer-events-none' : ''}
              `}
              onClick={() => handleSectionChange(service.id)}
              onMouseEnter={() => handleSectionChange(service.id)}
            >
              {/* Card Background */}
              <div className='absolute inset-0'>
                <div 
                  className='absolute inset-0 bg-cover bg-center transition-all duration-1000'
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <div className={`
                  absolute inset-0 transition-all duration-700
                  ${activeSection === service.id 
                    ? 'bg-gradient-to-tr from-[#9b593c]/95 via-[#9b593c]/90 to-[#7a472f]/95' 
                    : 'bg-gradient-to-tr from-[#9b593c]/80 via-[#9b593c]/75 to-[#7a472f]/80 group-hover:from-[#9b593c]/85 group-hover:via-[#9b593c]/80 group-hover:to-[#7a472f]/85'
                  }
                `} />
              </div>

              {/* Card Content */}
              <div className='relative z-10 h-96 lg:h-[32rem] p-8 flex flex-col justify-between'>
                {/* Top Section */}
                <div className='flex justify-between items-start'>
                  <div>
                    <div className='flex items-center gap-3 mb-4'>
                      <span className='text-3xl'>{service.icon}</span>
                      <div className='flex items-center gap-2'>
                        <FiClock className='w-4 h-4 text-white/80' />
                        <span className='text-sm text-white/80'>{service.duration}</span>
                      </div>
                    </div>
                    <h3 className={`
                      text-white font-bold transition-all duration-500
                      ${activeSection === service.id 
                        ? 'text-3xl md:text-4xl lg:text-5xl' 
                        : 'text-2xl md:text-3xl group-hover:text-4xl'
                      }
                    `}>
                      {service.title}
                    </h3>
                  </div>
                  
                  {activeSection === service.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className='bg-white/20 backdrop-blur-sm rounded-full p-3'
                    >
                      <FiCheck className='w-5 h-5 text-white' />
                    </motion.div>
                  )}
                </div>

                {/* Description Section */}
                <AnimatePresence mode='wait'>
                  {activeSection === service.id ? (
                    <motion.div
                      key="full"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className='space-y-6'
                    >
                      <p className='text-white/95 text-lg leading-relaxed'>
                        {service.fullDetails}
                      </p>
                      <div className='grid grid-cols-2 gap-3'>
                        {service.features.map((feature, idx) => (
                          <div key={idx} className='flex items-center gap-2'>
                            <FiCheck className='w-4 h-4 text-[#f5d07a] flex-shrink-0' />
                            <span className='text-white/90 text-sm'>{feature}</span>
                          </div>
                        ))}
                      </div>
                      <button className='inline-flex items-center gap-2 bg-white text-[#9b593c] font-semibold px-6 py-3 rounded-full hover:bg-gray-50 transition-all duration-300 hover:gap-4 group'>
                        <span>Learn More</span>
                        <FiArrowRight className='w-4 h-4 transition-transform group-hover:translate-x-1' />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="short"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className='space-y-4'
                    >
                      <p className='text-white/90 text-lg'>
                        {service.description}
                      </p>
                      <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-4'>
                          <div className='flex items-center gap-2'>
                            <FiStar className='w-4 h-4 text-[#f5d07a]' />
                            <span className='text-white text-sm'>{service.successRate} Success Rate</span>
                          </div>
                        </div>
                        <span className='text-white/70 text-sm flex items-center gap-1'>
                          Hover for details
                          <FiChevronRight className='w-4 h-4' />
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Active Service Details */}
        <AnimatePresence mode='wait'>
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className='relative bg-white rounded-3xl shadow-2xl overflow-hidden mb-16'
          >
            {/* Background Pattern */}
            <div className='absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-[#fef8f5]'></div>
            <div className='absolute top-0 right-0 w-64 h-64 bg-[#9b593c]/5 rounded-full -translate-y-32 translate-x-32'></div>
            <div className='absolute bottom-0 left-0 w-64 h-64 bg-[#7a472f]/5 rounded-full translate-y-32 -translate-x-32'></div>

            <div className='relative z-10 p-8 md:p-12 lg:p-16'>
              <div className='flex flex-col lg:flex-row items-center gap-12'>
                {/* Text Content */}
                <div className='lg:w-1/2 space-y-8'>
                  <div>
                    <div className='inline-flex items-center gap-2 px-4 py-2 bg-[#9b593c]/10 rounded-full mb-4'>
                      <span className='text-sm font-semibold text-[#9b593c] uppercase tracking-wider'>Featured Treatment</span>
                    </div>
                    <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6'>
                      {activeService?.title}
                    </h2>
                    <p className='text-lg text-gray-600 leading-relaxed mb-8'>
                      {activeService?.fullDetails}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                    <div className='bg-gray-50 rounded-xl p-4 text-center'>
                      <div className='text-2xl font-bold text-[#9b593c]'>{activeService?.successRate}</div>
                      <div className='text-sm text-gray-600'>Success Rate</div>
                    </div>
                    <div className='bg-gray-50 rounded-xl p-4 text-center'>
                      <div className='text-2xl font-bold text-[#9b593c]'>{activeService?.duration}</div>
                      <div className='text-sm text-gray-600'>Duration</div>
                    </div>
                    <div className='bg-gray-50 rounded-xl p-4 text-center'>
                      <div className='text-2xl font-bold text-[#9b593c]'>5+</div>
                      <div className='text-sm text-gray-600'>Treatment Options</div>
                    </div>
                    <div className='bg-gray-50 rounded-xl p-4 text-center'>
                      <div className='text-2xl font-bold text-[#9b593c]'>24/7</div>
                      <div className='text-sm text-gray-600'>Support</div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className='flex flex-col sm:flex-row gap-4 pt-4'>
                    <button className='group flex-1 inline-flex items-center justify-center gap-3 bg-[#9b593c] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#7a472f] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl'>
                      <FiCalendar className='w-5 h-5' />
                      <span>Book Appointment</span>
                      <FiArrowRight className='w-4 h-4 transition-transform group-hover:translate-x-1' />
                    </button>
                    <button className='group flex-1 inline-flex items-center justify-center gap-3 border-2 border-[#9b593c] text-[#9b593c] font-semibold px-8 py-4 rounded-full hover:bg-[#9b593c]/5 transition-all duration-300 hover:scale-105 active:scale-95'>
                      <FiImage className='w-5 h-5' />
                      <span>View Before & After</span>
                    </button>
                  </div>
                </div>

                {/* Image */}
                <div className='lg:w-1/2'>
                  <div className='relative'>
                    <div className='absolute -inset-6 bg-gradient-to-tr from-[#9b593c]/20 to-[#7a472f]/20 rounded-3xl blur-3xl'></div>
                    <div className='relative overflow-hidden rounded-2xl shadow-2xl'>
                      <img 
                        src={activeService?.image} 
                        alt={activeService?.title}
                        className='w-full h-[32rem] object-cover transform transition-transform duration-700 hover:scale-110'
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-black/30 to-transparent'></div>
                      <div className='absolute bottom-6 left-6'>
                        <div className='text-white text-sm font-medium'>
                          Photo: {activeService?.title} Procedure
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className='flex flex-col items-center'>
          <div className='flex gap-2 mb-4'>
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => handleSectionChange(service.id)}
                className={`
                  relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${activeSection === service.id 
                    ? 'bg-[#9b593c] text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }
                `}
              >
                {service.title}
              </button>
            ))}
          </div>
          <div className='flex items-center gap-3'>
            <div className='flex gap-1'>
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`
                    w-2 h-2 rounded-full transition-all duration-300
                    ${activeSection === service.id 
                      ? 'bg-[#9b593c] w-6' 
                      : 'bg-gray-300 hover:bg-gray-400'
                    }
                  `}
                />
              ))}
            </div>
            <span className='text-sm text-gray-500'>Auto-rotate: {isHovered ? 'Paused' : 'On'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage3
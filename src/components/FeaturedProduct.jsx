import React from 'react';
import appScreenshot from '../assets/thirukkural.jpeg';

const FeaturedProduct = () => {
  return (
    <section id="apps" className="bg-[#F8F9FA] py-20 px-8 w-full">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-[#4F56A4] text-xs font-bold tracking-wider uppercase mb-2">
            Our Flagship Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1128]">
            Featured Product
          </h2>
        </div>

        {/* Two-Column Grid for the Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Card: App Details (White) */}
          <div className="bg-white rounded-[2rem] p-10 md:p-12 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              {/* Dark Blue App Icon */}
              <div className="bg-[#0A1128] w-14 h-14 rounded-xl flex items-center justify-center mb-8">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Thirukkural App</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Explore the wisdom of 1,330 couplets with a modern, intuitive interface. We've transformed ancient philosophy into a seamless digital journey for discovery and reflection.
              </p>

              {/* Feature List */}
              <ul className="space-y-4 mb-10">
                {[
                  "Bilingual Translations & Interpretations",
                  "Daily Wisdom Notifications",
                  "Interactive Learning Path"
                ].map((feature, index) => (
                  <li key={index} className="flex items-center text-sm font-medium text-gray-800">
                    <svg className="w-5 h-5 text-[#4F56A4] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Play Store Button (Now a functional link) */}
            <div>
              <a 
                href="https://play.google.com/store/apps/details?id=YOUR_APP_PACKAGE_NAME" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#1A1A1E] text-white px-6 py-3.5 rounded-lg font-medium hover:bg-black transition-colors flex items-center gap-3 text-sm inline-flex"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download on Play Store
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Card: Phone Mockup (Gradient) */}
          <div className="bg-gradient-to-br from-[#1c2541] to-[#4a5e88] rounded-[2rem] p-10 flex flex-col items-center justify-between relative overflow-hidden min-h-[600px]">
            
            {/* --- THE CSS PHONE MOCKUP --- */}
            <div className="relative w-[280px] h-[580px] bg-[#1a1a1a] border-[12px] border-[#1a1a1a] rounded-[3rem] shadow-2xl mt-4 z-10 flex-shrink-0">
              
              {/* The "Dynamic Island" / Camera Notch */}
              <div className="absolute top-0 inset-x-0 mx-auto w-[120px] h-[25px] bg-[#1a1a1a] rounded-b-3xl z-20 flex justify-center items-end pb-1">
                 <div className="w-12 h-1.5 bg-gray-800 rounded-full"></div>
              </div>

              {/* The actual screen area (where your image goes) */}
              <div className="relative w-full h-full bg-white rounded-[2.25rem] overflow-hidden">
                <img 
                  src={appScreenshot} 
                  alt="Thirukkural App Screenshot" 
                  className="w-full h-full object-cover object-top"
                />
              </div>

            </div>
            {/* --- END PHONE MOCKUP --- */}

            {/* Quote at the bottom */}
            <div className="mt-8 z-10">
              <p className="text-white/90 italic text-center font-medium text-sm px-6">
                "Tradition is not the worship of ashes, but the preservation of fire."
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FeaturedProduct;
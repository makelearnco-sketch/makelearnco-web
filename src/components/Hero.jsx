import React from 'react';
// 1. IMPORT YOUR GENERATED IMAGE HERE
import creatorImage from '../assets/appmockup.jpeg'; 

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12 w-full">
      
      {/* Left Column: Typography & Action Buttons */}
      <div className="md:w-1/2 flex flex-col items-start text-left z-10">
        
        {/* Optional small badge */}
        <div className="bg-indigo-50 border border-indigo-100 text-[#4F56A4] text-xs font-bold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
          Independent Developer & Creator
        </div>

        <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] text-[#0A1128] mb-6 tracking-tight">
          Empowering <br />
          Knowledge through <br />
          <span className="text-[#4F56A4]">Modern Technology</span>
        </h1>
        
        <p className="text-lg text-gray-600 mb-10 max-w-md leading-relaxed">
          I build intuitive mobile apps, e-learning tools, and full-stack websites. Bridging the gap between traditional wisdom and digital innovation.
        </p>
        
        {/* The New Functional Buttons */}
        <div className="flex flex-wrap gap-4">
          <a 
            href="#apps" 
            className="bg-[#0A1128] text-white px-7 py-3.5 rounded-lg font-medium hover:bg-[#1C2541] transition-all shadow-lg shadow-[#0A1128]/20 flex items-center gap-2"
          >
            View My Apps
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </a>
          
          <a 
            href="#support" 
            className="bg-white border-2 border-[#EAEAF2] text-[#0A1128] px-7 py-3.5 rounded-lg font-medium hover:border-[#0A1128] transition-all flex items-center gap-2"
          >
            Work With Me
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>

      {/* Right Column: Upgraded App Mockup Container */}
      <div className="md:w-1/2 w-full flex justify-center relative">
        
        {/* Decorative Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-indigo-100 to-blue-50 rounded-full blur-3xl -z-10 opacity-70"></div>

        {/* The Mockup Box - USE YOUR NEW IMAGE HERE */}
        <div className="bg-[#1C1C1E] rounded-[2rem] p-4 w-full max-w-[500px] aspect-square flex items-center justify-center relative shadow-2xl border border-gray-800 hover:-translate-y-2 transition-transform duration-500 overflow-hidden">
           
           <img 
              src={creatorImage} 
              alt="Digital Creator Portfolio Collage" 
              className="w-full h-full object-cover rounded-[1.5rem]" 
           />

        </div>
      </div>

    </section>
  );
};

export default Hero;
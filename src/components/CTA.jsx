import React from 'react';

const CTA = () => {
  return (
    <section id="support" className="px-8 py-16 md:py-24 w-full max-w-7xl mx-auto">
      {/* Dark Blue Rounded Container */}
      <div className="bg-[#0A1128] rounded-[2.5rem] py-16 px-8 text-center flex flex-col items-center shadow-2xl">
        
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
          Need assistance or have feedback?
        </h2>
        
        <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
          I am here to help you make the most of your learning journey with MakeLearnCo apps.
        </p>
        
        {/* Contact Us Link formatted as a Button */}
        <a 
          href="mailto:makelearnco@gmail.com?subject=Inquiry from MakeLearnCo Website"
          className="bg-[#EAEAF2] text-[#0A1128] px-8 py-3.5 rounded-lg font-semibold hover:bg-white transition-colors flex items-center gap-3 inline-flex mb-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Contact Me
        </a>

        {/* The Fallback for Desktop Users */}
        <p className="text-gray-400 text-sm">
          Or email me directly at <span className="text-white font-medium select-all cursor-pointer">makelearnco@gmail.com</span>
        </p>

      </div>
    </section>
  );
};

export default CTA;
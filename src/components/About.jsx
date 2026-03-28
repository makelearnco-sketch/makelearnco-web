import React from 'react';
import profileImage from '../assets/potrait.png';

const About = () => {
  return (
    <section id="about" className="py-20 px-8 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-16">
      
      {/* Left Column: Solopreneur Portrait */}
      <div className="md:w-[40%] w-full flex justify-center">
        <div className="w-full max-w-[400px] aspect-[4/5] bg-[#0D1117] rounded-[2.5rem] shadow-xl overflow-hidden flex items-center justify-center relative border border-gray-800">
           
           <img 
              src={profileImage} 
              alt="Portrait of the founder" 
              className="w-full max-w-[400px] aspect-[4/5] object-cover rounded-[2.5rem] shadow-xl border border-gray-100"
           />
           
           {/* Subtle background glow effect */}
           <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-blue-500/10 blur-[50px] rounded-full"></div>
        </div>
      </div>

      {/* Right Column: Text Content */}
      <div className="md:w-[60%] flex flex-col items-start text-left">
        <p className="text-[#4F56A4] text-sm font-bold tracking-wider uppercase mb-3">
          The Creator Behind MakeLearnCo
        </p>
        <h2 className="text-4xl md:text-5xl font-bold leading-tight text-[#0A1128] mb-6 tracking-tight">
          Hello from <span className="text-[#4F56A4]">Tamil Nadu</span>
        </h2>
        
        <div className="space-y-5 text-gray-600 text-lg leading-relaxed mb-8">
          <p>
            I'm a passionate solopreneur and B.Tech Information Technology graduate on a mission to build digital experiences that matter. 
          </p>
          
          <blockquote className="border-l-4 border-[#4F56A4] pl-4 italic text-gray-800 font-medium my-6">
            "A jack of all trades is a master of none, but oftentimes better than a master of one."
          </blockquote>
          
          <p>
            As a freelancer, I embrace this philosophy fully. I wear many hats to bring ideas to life from end to end. I specialize in building custom websites tailored for small businesses, personal portfolios, and educational institutions like schools. 
          </p>
          <p>
            Whether I'm coding mobile apps and e-learning tools, editing dynamic videos, or designing striking event posters, I handle the entire creative and technical process. Currently, I am scaling my independent business by blending modern technology with meaningful content. If you need a versatile developer to bring your vision to reality, I'd love to work with you.
          </p>
        </div>

        {/* Skills Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['Custom Websites', 'App Creation', 'E-Learning Tools', 'Event Posters', 'Video Editing'].map((skill) => (
            <span key={skill} className="px-4 py-2 bg-[#F0F0F5] text-[#0A1128] text-sm font-medium rounded-full">
              {skill}
            </span>
          ))}
        </div>

      </div>

    </section>
  );
};

export default About;
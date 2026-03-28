import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProduct from './components/FeaturedProduct';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#FCFCFC] font-sans flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <FeaturedProduct />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
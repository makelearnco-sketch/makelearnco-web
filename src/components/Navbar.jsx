import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-8 max-w-7xl mx-auto w-full">
      {/* Brand Logo */}
      <div className="text-2xl font-bold tracking-tight text-gray-900">
        MakeLearnCo
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-8 items-center text-sm font-medium text-gray-600">
        <a href="#apps" className="hover:text-gray-900 transition-colors">Our Apps</a>
        <a href="#about" className="hover:text-gray-900 transition-colors">About</a>
        <a href="#support" className="hover:text-gray-900 transition-colors">Support</a>
      </div>
    </nav>
  );
};

export default Navbar;
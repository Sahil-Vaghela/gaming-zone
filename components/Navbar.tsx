
import React, { useState } from 'react';

interface NavbarProps {
  currentPage: string;
  setPage: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Games', id: 'games' },
    { name: 'Equipment', id: 'equipment' },
    { name: 'About', id: 'about' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-nexus-cyan/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage('home')}>
            <div className="w-10 h-10 bg-nexus-cyan rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.6)]">
              <i className="fa-solid fa-bolt text-nexus-dark text-xl"></i>
            </div>
            <span className="font-orbitron text-2xl font-bold tracking-tighter">
              GAMING<span className="text-nexus-cyan">CLUB</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setPage(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium font-rajdhani transition-all duration-300 uppercase tracking-widest ${
                    currentPage === link.id
                      ? 'text-nexus-cyan shadow-[0_4px_0_-2px_#00f3ff]'
                      : 'text-gray-300 hover:text-nexus-cyan'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-nexus-cyan/20 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setPage(link.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-4 rounded-md text-base font-medium font-rajdhani uppercase tracking-widest ${
                  currentPage === link.id ? 'text-nexus-cyan' : 'text-gray-300'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Games from './pages/Games';
import About from './pages/About';
import { EQUIPMENT_DATA } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  // Simple scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home setPage={setCurrentPage} />;
      case 'games': return <Games />;
      case 'about': return <About />;
      case 'equipment': return (
        <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-in fade-in duration-700">
          <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-16 text-center">OUR <span className="text-nexus-cyan">ARSENAL</span></h1>
          <div className="grid grid-cols-1 gap-12">
            {EQUIPMENT_DATA.map((item, i) => (
              <div key={item.id} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center glass p-8 rounded-3xl border border-white/5`}>
                <div className="flex-1 w-full">
                  <img src={item.image} alt={item.name} className="rounded-2xl w-full h-80 object-cover shadow-2xl border border-white/10" />
                </div>
                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-nexus-cyan/20 rounded-lg flex items-center justify-center">
                      <i className={`fa-solid ${item.icon} text-nexus-cyan text-xl`}></i>
                    </div>
                    <h2 className="font-orbitron text-3xl font-bold">{item.name}</h2>
                  </div>
                  <div className="text-5xl font-black text-nexus-cyan font-orbitron">COUNT: {item.count}</div>
                  <p className="font-rajdhani text-xl text-gray-400 leading-relaxed italic">"{item.details}"</p>
                  <div className="pt-6 grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="text-nexus-cyan text-[10px] font-orbitron uppercase mb-1">Maintenance</div>
                      <div className="font-rajdhani text-white">Weekly Overhaul</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="text-nexus-magenta text-[10px] font-orbitron uppercase mb-1">Status</div>
                      <div className="font-rajdhani text-white">Active / Online</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
      default: return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-rajdhani selection:bg-nexus-cyan selection:text-nexus-dark">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="flex-1">
        {renderPage()}
      </main>

      <footer className="bg-nexus-dark border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-nexus-cyan rounded-md flex items-center justify-center">
                  <i className="fa-solid fa-bolt text-nexus-dark text-sm"></i>
                </div>
                <span className="font-orbitron text-xl font-bold tracking-tighter">
                  GAMING<span className="text-nexus-cyan">CLUB</span>
                </span>
              </div>
              <p className="text-gray-500 max-w-sm mb-6">
                The city's premier gaming hub. Experience the next level of entertainment with our state-of-the-art equipment and vibrant community.
              </p>
              <div className="flex gap-4">
                {['facebook', 'twitter', 'instagram', 'discord', 'twitch'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-nexus-cyan hover:border-nexus-cyan/50 transition-all border border-white/5">
                    <i className={`fa-brands fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-orbitron text-sm font-bold text-white mb-6 uppercase tracking-widest">QUICK LINKS</h4>
              <ul className="space-y-4 font-medium text-gray-500">
                {['Home', 'Games', 'Equipment', 'About', 'Contact'].map(link => (
                  <li key={link}><button onClick={() => setCurrentPage(link.toLowerCase())} className="hover:text-nexus-cyan transition-colors">{link}</button></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-orbitron text-sm font-bold text-white mb-6 uppercase tracking-widest">VISIT US</h4>
              <ul className="space-y-4 font-medium text-gray-500">
                <li className="flex items-start gap-3">
                  <i className="fa-solid fa-location-dot mt-1 text-nexus-cyan"></i>
                  <span>404 Cyber Lane, <br />Neon District, TC 10101</span>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fa-solid fa-phone text-nexus-cyan"></i>
                  <span>+1 (555) CLUB-HUB</span>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fa-solid fa-envelope text-nexus-cyan"></i>
                  <span>play@gamingclub.io</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 text-center text-gray-600 text-sm">
            <p>&copy; 2024 Gaming Club Zone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

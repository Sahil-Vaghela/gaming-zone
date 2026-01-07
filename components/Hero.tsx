
import React from 'react';

const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-nexus-cyan/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nexus-purple/10 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-orbitron text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-tight">
          LEVEL UP YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-nexus-cyan via-nexus-purple to-nexus-magenta animate-gradient-x">
            GAMING REALITY
          </span>
        </h1>
        
        <p className="font-rajdhani text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 tracking-wide">
          The ultimate destination for premium PS5 gaming, immersive VR experiences, and legendary pool matches.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={onExplore}
            className="group relative px-8 py-4 bg-nexus-cyan text-nexus-dark font-orbitron font-bold rounded-sm overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">EXPLORE NEXUS</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
          </button>
          
          <button className="px-8 py-4 border border-nexus-cyan/30 hover:border-nexus-cyan text-nexus-cyan font-orbitron font-bold rounded-sm transition-all bg-nexus-cyan/5">
            BOOK A SESSION
          </button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-10">
          {[
            { label: 'PS5 CONSOLES', val: '5' },
            { label: 'VR STATIONS', val: '1' },
            { label: 'POOL TABLES', val: '1' },
            { label: 'GAME LIBRARY', val: '50+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-1">{stat.val}</div>
              <div className="text-xs font-rajdhani text-nexus-cyan tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;

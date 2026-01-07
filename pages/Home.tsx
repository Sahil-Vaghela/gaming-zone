
import React from 'react';
import Hero from '../components/Hero';
import { GAMES_DATA, EQUIPMENT_DATA } from '../constants';

const Home: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <Hero onExplore={() => setPage('games')} />

      {/* Featured Games Section */}
      <section className="py-24 bg-nexus-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="font-orbitron text-3xl md:text-5xl font-bold mb-4">
                POPULAR <span className="text-nexus-cyan">TITLES</span>
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-nexus-cyan to-transparent"></div>
            </div>
            <button 
              onClick={() => setPage('games')}
              className="text-nexus-cyan font-rajdhani font-bold tracking-[0.2em] hover:translate-x-2 transition-transform"
            >
              VIEW FULL LIBRARY <i className="fa-solid fa-arrow-right ml-2"></i>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GAMES_DATA.slice(0, 3).map((game) => (
              <div key={game.id} className="group relative rounded-xl overflow-hidden glass border border-white/5 hover:border-nexus-cyan/30 transition-all duration-500 hover:-translate-y-2">
                <div className="aspect-[16/9] overflow-hidden">
                  <img 
                    src={game.image} 
                    alt={game.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-nexus-dark via-transparent to-transparent opacity-60"></div>
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-orbitron text-nexus-cyan tracking-widest uppercase mb-2 block">{game.genre}</span>
                  <h3 className="font-orbitron text-xl font-bold text-white mb-2">{game.title}</h3>
                  <p className="font-rajdhani text-gray-400 text-sm line-clamp-2">{game.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Highlights */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {EQUIPMENT_DATA.map((item) => (
                  <div key={item.id} className="p-6 glass border border-white/5 rounded-lg group hover:bg-nexus-cyan/5 transition-colors">
                    <i className={`fa-solid ${item.icon} text-3xl text-nexus-cyan mb-4 group-hover:animate-bounce`}></i>
                    <h4 className="font-orbitron text-lg font-bold text-white mb-1">{item.name}</h4>
                    <div className="text-2xl font-black text-nexus-cyan mb-2">x{item.count}</div>
                    <p className="font-rajdhani text-sm text-gray-400">{item.details}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="font-orbitron text-3xl md:text-5xl font-bold mb-6">
                ELITE <br />
                <span className="text-nexus-cyan">HARDWARE</span>
              </h2>
              <p className="font-rajdhani text-lg text-gray-400 mb-8 max-w-lg">
                We provide the most powerful gaming ecosystem in the city. From ultra-low latency PS5 gaming to mind-bending VR adventures.
              </p>
              <div className="space-y-4">
                {['4K 120Hz Displays', 'Haptic DualSense Edge', 'Elite Pro Seating', 'High-Speed Fiber'].map((feat, i) => (
                  <div key={i} className="flex items-center gap-3 text-white font-rajdhani">
                    <i className="fa-solid fa-circle-check text-nexus-cyan"></i>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

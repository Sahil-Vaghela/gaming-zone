
import React from 'react';
import { GAMES_DATA } from '../constants';

const Games: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center mb-16">
        <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-6">GAME <span className="text-nexus-cyan">LIBRARY</span></h1>
        <p className="font-rajdhani text-xl text-gray-400 max-w-2xl mx-auto">
          Explore our handpicked selection of top-tier titles available across all 5 PS5 stations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {GAMES_DATA.map((game) => (
          <div key={game.id} className="flex flex-col glass border border-white/5 rounded-xl overflow-hidden hover:border-nexus-cyan/50 transition-all group">
            <div className="h-64 overflow-hidden relative">
              <img src={game.image} alt={game.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 right-4 bg-nexus-cyan text-nexus-dark px-3 py-1 rounded-sm font-orbitron text-[10px] font-bold">
                PS5 READY
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="text-nexus-cyan text-[10px] font-orbitron tracking-widest mb-2 uppercase">{game.genre}</div>
              <h3 className="font-orbitron text-2xl font-bold mb-4">{game.title}</h3>
              <p className="font-rajdhani text-gray-400 leading-relaxed mb-6">{game.description}</p>
              <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-nexus-dark bg-nexus-cyan/20 flex items-center justify-center">
                      <i className="fa-solid fa-gamepad text-[10px] text-nexus-cyan"></i>
                    </div>
                  ))}
                </div>
                <span className="text-[10px] font-orbitron text-gray-500 uppercase tracking-tighter">Available on all units</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 glass border border-dashed border-nexus-cyan/30 rounded-2xl text-center">
        <h3 className="font-orbitron text-2xl font-bold mb-4">WANT TO SEE A SPECIFIC GAME?</h3>
        <p className="font-rajdhani text-gray-400 mb-8 max-w-xl mx-auto">
          We update our library monthly. If there's a title you're dying to play, let our staff know on your next visit!
        </p>
        <button className="px-8 py-3 bg-nexus-cyan/10 border border-nexus-cyan text-nexus-cyan font-orbitron font-bold rounded-sm hover:bg-nexus-cyan hover:text-nexus-dark transition-all">
          SUGGEST A GAME
        </button>
      </div>
    </div>
  );
};

export default Games;

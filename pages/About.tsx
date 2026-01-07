
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-8">
            OUR <span className="text-nexus-cyan">CLUB</span> STORY
          </h1>
          <p className="font-rajdhani text-xl text-gray-300 leading-relaxed mb-6">
            Founded in 2024, Gaming Club was born out of a desire to bring the "couch co-op" spirit back to the modern era with world-class equipment.
          </p>
          <p className="font-rajdhani text-lg text-gray-400 leading-relaxed mb-8">
            We believe that gaming is better together. Whether you're competing in a high-stakes FIFA tournament, exploring the depths of VR, or just chilling with a game of pool, our space is designed for maximum immersion and comfort.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-nexus-cyan font-orbitron text-3xl font-bold mb-1">05</div>
              <div className="text-gray-500 font-rajdhani text-xs tracking-widest uppercase">Premium PS5 Stations</div>
            </div>
            <div>
              <div className="text-nexus-magenta font-orbitron text-3xl font-bold mb-1">01</div>
              <div className="text-gray-500 font-rajdhani text-xs tracking-widest uppercase">VR Odyssey Room</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-nexus-cyan/20 blur-[100px] -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" 
            alt="Gaming Lounge" 
            className="rounded-2xl border border-white/10 shadow-2xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {[
          { title: 'Vision', icon: 'fa-eye', desc: 'To be the ultimate social hub for gamers of all skill levels.' },
          { title: 'Community', icon: 'fa-users', desc: 'Building a space where strangers become squadmates.' },
          { title: 'Tech', icon: 'fa-microchip', desc: 'Providing always-current hardware for the best performance.' },
        ].map((item, i) => (
          <div key={i} className="p-10 glass border border-white/5 rounded-2xl text-center group hover:border-nexus-cyan/30 transition-all">
            <div className="w-16 h-16 bg-nexus-cyan/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <i className={`fa-solid ${item.icon} text-nexus-cyan text-2xl`}></i>
            </div>
            <h3 className="font-orbitron text-xl font-bold mb-4">{item.title}</h3>
            <p className="font-rajdhani text-gray-400">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-nexus-cyan p-12 rounded-3xl text-nexus-dark text-center">
        <h2 className="font-orbitron text-3xl md:text-5xl font-black mb-6">VISIT THE CLUB TODAY</h2>
        <p className="font-rajdhani text-xl font-medium mb-10 opacity-80 max-w-2xl mx-auto">
          We're open every day from 10 AM to 12 AM. No reservations needed, just walk in and plug into the game.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="bg-nexus-dark/10 px-6 py-3 rounded-full font-orbitron text-sm font-bold flex items-center gap-2">
            <i className="fa-solid fa-location-dot"></i> 404 Cyber Lane, Tech City
          </div>
          <div className="bg-nexus-dark/10 px-6 py-3 rounded-full font-orbitron text-sm font-bold flex items-center gap-2">
            <i className="fa-solid fa-clock"></i> OPEN 24/7 FOR MEMBERS
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

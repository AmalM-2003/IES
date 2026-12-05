import React from 'react';
import statsData from '../../data/statsData'
import StatsImg from '../../assets/images/Stats.webp'

const  Stats = () => {
  return (
    <section className="bg-teal-900 py-20 relative overflow-hidden">
      <img  src={StatsImg} className="absolute inset-0 w-full h-full object-cover object-center opacity-10 mix-blend-overlay pointer-events-none"/>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {statsData.map((stat) => (
            <div 
              key={stat.id} 
              className="bg-white/10 backdrop-blur-md p-8 rounded-4xl border border-white/20 flex flex-col items-center justify-center text-center hover:bg-white/15 transition-colors"
            >
              <span className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-b from-white to-emerald-200 mb-2 drop-shadow-sm">
                {stat.count}
              </span>
              <span className="text-sm text-teal-100 uppercase tracking-widest font-bold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
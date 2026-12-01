import React from 'react';
import { FaArrowDown } from 'react-icons/fa';

import batches from '../../data/batches';

export default function UpcomingBatches() {


  return (
    <section className="w-full bg-gradient-to-br from-teal-900 to-emerald-900 relative overflow-hidden py-16 border-y border-teal-800">
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {batches.map((batch, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-center hover:bg-white/15 transition-colors shadow-lg">
              <h3 className="text-2xl font-bold text-white mb-4">{batch.title}</h3>
              <div className="flex flex-wrap justify-center gap-2 mb-5">
                {batch.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-teal-950/50 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-teal-100 font-medium">
                Duration: <span className="text-white font-bold">{batch.duration}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="text-center flex flex-col items-center">
          <p className="text-emerald-300 font-bold uppercase tracking-widest text-sm mb-3">
            Fill the form below to apply
          </p>
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center animate-bounce border border-white/20 shadow-md">
            <FaArrowDown className="text-white" />
          </div>
        </div>

      </div>
    </section>
  );
}
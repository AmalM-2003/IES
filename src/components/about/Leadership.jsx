import React from 'react';
import { FaUserTie } from 'react-icons/fa';

import leadersData from '../../data/leadersData';

const Leadership = () => {
  return (
    <section className="bg-white py-24 border-b border-gray-200">
      <div className="container mx-auto px-6 text-center">
        <span className="text-emerald-600 font-bold tracking-widest text-sm uppercase mb-2 block">Leadership</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          Behind Our Success Stories
        </h2>
        <p className="text-slate-600 mt-4 font-medium mb-12">
            Guiding IES Academy with decades of experience and a relentless commitment to student excellence.
        </p>

        <div className="flex flex-wrap justify-center gap-12 md:gap-24">
          {leadersData.map((leader) => (
            <div key={leader.id} className="flex flex-col items-center group">
              <div className="w-49 h-59 md:w-56 md:h-69 bg-slate-50 border-4 border-white rounded-4xl overflow-hidden flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] group-hover:shadow-[0_20px_40px_rgba(16,185,129,0.15)] group-hover:-translate-y-2 transition-all duration-500">
                {leader.image ? (
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="text-slate-300 flex flex-col items-center gap-3">
                    <FaUserTie size={48} className="text-slate-200" />
                    <span className="text-xs font-bold uppercase tracking-wider">Photo Area</span>
                  </div>
                )}
              </div>
              <span className="mt-6 text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{leader.name}</span>
              <span className="text-sm font-medium text-slate-500 mt-1">Founder / Director</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Leadership;
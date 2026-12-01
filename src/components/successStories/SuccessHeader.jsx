import React from 'react';
import { FaTrophy, FaUserGraduate, FaBuilding } from 'react-icons/fa';

const SuccessHeader = () => {
  return (
    <>
      <section className="bg-teal-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')]"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full mb-6">
            {/* Where Dreams Become Reality */}
            Dreams to Reality
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
            Stories of <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Excellence</span>
          </h1>
          <p className="text-teal-50 text-lg md:text-xl font-medium leading-relaxed">
            Behind every selection is a story of hard work, perfect strategy, and unwavering guidance. Meet the achievers who made IES Academy proud.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 -mt-10 relative z-20 mb-16">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 flex flex-wrap justify-around items-center gap-8 text-center">
          <div>
            <div className="flex justify-center text-emerald-500 mb-2"><FaUserGraduate size={32} /></div>
            <h3 className="text-3xl font-extrabold text-slate-900">5,000+</h3>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Selections</p>
          </div>
          <div className="w-px h-16 bg-gray-200 hidden md:block"></div>
          <div>
            <div className="flex justify-center text-teal-600 mb-2"><FaBuilding size={32} /></div>
            <h3 className="text-3xl font-extrabold text-slate-900">Top 10</h3>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">PSU Banks</p>
          </div>
          <div className="w-px h-16 bg-gray-200 hidden md:block"></div>
          <div>
            <div className="flex justify-center text-amber-500 mb-2"><FaTrophy size={32} /></div>
            <h3 className="text-3xl font-extrabold text-slate-900">98.5%</h3>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Success Rate</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default SuccessHeader;
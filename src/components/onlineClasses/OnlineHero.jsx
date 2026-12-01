import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaVideo, FaPlayCircle, FaArrowRight, FaStar, FaCheckCircle } from 'react-icons/fa';

const OnlineHero = () => {
  const navigate = useNavigate();

  return (       
    <section className="bg-teal-900 text-white pt-24 pb-20 md:pt-32 md:pb-28 relative overflow-hidden flex flex-col items-center min-h-[90vh]">

      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')]"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-10 -left-24 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-20 flex flex-col items-center">

        <div className="w-full max-w-4xl text-center mx-auto mb-12 md:mb-16">
          <span className="inline-block py-1 px-4 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-400/30 backdrop-blur-sm shadow-sm">
            Premium Digital Platform
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            Bring IES Academy <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">To Your Home.</span>
          </h1>
        </div>

        <div className="w-full bg-teal-950/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row relative">
          
          <div className="w-full lg:w-5/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10">
            <p className="text-teal-50 text-base md:text-lg font-medium leading-relaxed mb-8">
              Access Kerala's most trusted coaching methodology from anywhere. Master your target exams with high-definition video lectures, exhaustive test series, and comprehensive GK & current affairs.
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 text-teal-100 font-medium">
                <FaCheckCircle className="text-emerald-400 text-lg" /> Preparation for Bank, SSC & Railway
              </li>
              <li className="flex items-center gap-3 text-teal-100 font-medium">
                <FaCheckCircle className="text-emerald-400 text-lg" /> 24/7 Access to Recorded Classes
              </li>
              <li className="flex items-center gap-3 text-teal-100 font-medium">
                <FaCheckCircle className="text-emerald-400 text-lg" /> Premium Mock Test Portal
              </li>
            </ul>
            
            <button 
              onClick={() => navigate('/admissions')} 
              className="w-full sm:w-max bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-10 py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:-translate-y-1 flex items-center justify-center gap-3 group"
            >
              Enroll in Online Batch <FaArrowRight className="group-hover:translate-x-1 transition-transform text-sm" />
            </button>
          </div>

          <div className="w-full lg:w-7/12 relative min-h-[300px] md:min-h-[450px]">
            <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-teal-950/80 via-transparent to-transparent z-10"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="IES Online Portal" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            
            <div className="absolute inset-0 z-20 flex items-center justify-center group cursor-pointer transition-all duration-300 hover:bg-slate-900/10">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/30 shadow-xl">
                <FaPlayCircle className="text-white text-5xl translate-x-0.5 opacity-90 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="absolute top-6 right-6 md:top-10 md:right-10 bg-white/10 backdrop-blur-xl p-4 md:p-5 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-4 z-30 animate-[pulse_6s_ease-in-out_infinite]">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500 rounded-full flex items-center justify-center text-slate-900 shadow-inner">
                <FaVideo size={18} />
              </div>
              <div className="hidden sm:block">
                <p className="text-white font-extrabold text-sm md:text-base tracking-tight">200+ Videos</p>
                <p className="text-teal-200 text-[9px] md:text-[10px] font-bold uppercase tracking-widest mt-0.5">HD Recorded</p>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-white p-4 md:p-5 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-3 md:gap-4 z-30 hover:-translate-y-2 transition-transform duration-300">
              <div className="flex -space-x-1.5">
                {[1,2,3,4,5].map((star) => <FaStar key={star} className="text-amber-400 text-lg md:text-xl drop-shadow-sm" />)}
              </div>
              <div className="border-l-2 border-slate-100 pl-3 md:pl-4">
                <p className="text-slate-900 font-black text-base md:text-lg leading-none">4.9</p>
                <p className="text-slate-500 text-[9px] md:text-[10px] font-bold uppercase tracking-widest mt-1">Top Rated</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default OnlineHero;
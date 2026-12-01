import React from 'react';
import { Link } from 'react-router-dom';

const WhyChooseUs = () => {
  return (
    <section className="bg-[#0f172a] text-white py-28 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-teal-600/30 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Why we are the <span className="text-teal-400">best solution</span> for Bank Jobs.
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed font-medium">
              We combine rigorous mock tests, high-standard discussions, and disciplined daily schedules to turn graduates into successful professionals.
            </p>
            <Link 
              to="/about"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-emerald-500/30">
              Know More About US 
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="space-y-6 lg:mt-12">
              <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-600 hover:bg-slate-700 transition-colors relative overflow-hidden">
                <span className="absolute -right-4 -bottom-8 text-8xl font-black text-white/[0.05] z-0 pointer-events-none">01</span>
                <div className="relative z-10">
                  <h4 className="font-bold text-xl mb-3 text-teal-300">35+ Years Legacy</h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">Decades of dedicated coaching experience helping aspirants secure bank posts.</p>
                </div>
              </div>
              <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-600 hover:bg-slate-700 transition-colors relative overflow-hidden">
                <span className="absolute -right-4 -bottom-8 text-8xl font-black text-white/[0.05] z-0 pointer-events-none">02</span>
                <div className="relative z-10">
                  <h4 className="font-bold text-xl mb-3 text-teal-300">High Ratio</h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">Consistently high placement rates across multiple nationalized and private banks.</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-600 hover:bg-slate-700 transition-colors relative overflow-hidden">
                <span className="absolute -right-4 -bottom-8 text-8xl font-black text-white/[0.05] z-0 pointer-events-none">03</span>
                <div className="relative z-10">
                  <h4 className="font-bold text-xl mb-3 text-teal-300">Regular Mocks</h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">Timed computer-based tests simulating actual banking examination environments.</p>
                </div>
              </div>
              <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-600 hover:bg-slate-700 transition-colors relative overflow-hidden">
                <span className="absolute -right-4 -bottom-8 text-8xl font-black text-white/[0.05] z-0 pointer-events-none">04</span>
                <div className="relative z-10">
                  <h4 className="font-bold text-xl mb-3 text-teal-300">Dedicated Care</h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">Focused instruction tailored for IBPS, SBI, and RBI officer/clerk exams.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
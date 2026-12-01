import React from 'react';
import { FaArrowRight, FaAward } from 'react-icons/fa';
import Hero1 from '../../assets/images/Home/Hero4.webp';
import { Link } from 'react-router-dom';



const  Hero = () => {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-white">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-50/80 rounded-l-[100px] pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-100/60 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="w-full lg:w-1/2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
            Top Rated Institute
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-[1.1] text-slate-900 tracking-tight">
            Achieve Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-teal-600">Bank Exam Success</span>
          </h1>
          <p className="text-slate-700 text-lg md:text-xl mb-10 max-w-lg leading-relaxed font-medium">
            Join the institute that produces top rankers year after year. Your journey to a prestigious banking career starts with our proven methodology.
          </p>
         <div className="flex flex-wrap gap-4 items-center">
          <Link
            to="/courses"
            className="bg-teal-900 hover:bg-teal-800 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_8px_20px_rgba(13,148,136,0.2)] hover:shadow-[0_12px_25px_rgba(13,148,136,0.3)] hover:-translate-y-1 flex items-center gap-2 group"
          >
            Explore Courses
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/success"
            className="bg-white hover:bg-emerald-50 text-teal-950 font-bold px-8 py-4 rounded-xl transition-colors duration-300 border-2 border-emerald-200 shadow-sm"
          >
            View Results
          </Link>
        </div>
        </div>
        
        <div className="w-full lg:w-1/2 relative mt-10 lg:mt-0">
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-[radial-gradient(#10b981_2px,transparent_2px)] [background-size:16px_16px] opacity-30"></div>
          
          <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-100 aspect-square md:aspect-[4/3]">
             <img 
              src = {Hero1}
               alt="Successful Student" 
               className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
             />
          </div>

          <div className="absolute -bottom-8 -right-4 md:right-8 bg-white p-6 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-gray-200 flex items-center gap-5 z-20">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white shadow-inner">
              <FaAward size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-bold uppercase tracking-wider">Success Rate</p>
              <p className="text-3xl font-extrabold text-slate-900">98.5%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero; 
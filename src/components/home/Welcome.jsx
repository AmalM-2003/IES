import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import campusImg from "../../assets/images/Home/Campus.webp";
import ClassroomArea from "../../assets/images/Home/ClassroomArea.webp"
import Library from "../../assets/images/Home/Library.webp"

const Welcome = () => {
  return (
    <section className="py-24 container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div className="space-y-8">
          <div>
            <span className="text-emerald-700 font-bold tracking-widest text-sm uppercase">About Us</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
              Welcome to IES
            </h2>
          </div>
          <p className="text-slate-800 leading-relaxed text-lg">
            We proudly claim that we are a credible and dependable banking service training institute of high reputation. We have already moulded more than <strong className="text-teal-950 font-extrabold">33,000+ bank employees</strong> within a span of 35+ years. 
          </p>
          <p className="text-slate-800 leading-relaxed text-lg">
            So many vacancies are being expected in two or three years in different banks. We take up this challenge and plan a constant, aggressive move to impart instruction and skill for prospective bank employees.
          </p>
          
          <div className="bg-white p-8 rounded-2xl border-l-4 border-emerald-600 shadow-md relative mt-8">
            <FaQuoteLeft className="absolute top-6 right-6 text-emerald-100 text-4xl" />
            <p className="text-slate-900 font-semibold leading-relaxed text-lg relative z-10 italic">
              "Not mere success, but distinction is our motto. Join IES with confidence and work hard with us to reap laurels."
            </p>
            <div className="pt-6 flex items-center gap-4">
              <div className="w-10 h-10 bg-teal-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-teal-800 font-bold text-xs">IES</div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Director's Desk</h4>
                <p className="text-xs text-emerald-700 font-bold">IES Academy</p>
              </div>
            </div>
          </div>
        </div>

     <div className="grid grid-cols-2 gap-4 h-[500px]">
  <div className="relative bg-emerald-100 rounded-3xl overflow-hidden border border-emerald-200 h-full group">
    <img
      src={ClassroomArea}
      alt="Classroom Area"
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/70 text-white backdrop-blur-sm">
      Classroom Area
    </span>
  </div>

  <div className="grid grid-rows-2 gap-4 h-full">
    <div className="relative bg-teal-100 rounded-3xl overflow-hidden border border-teal-200 group">
      <img
        src={Library}
        alt="Library"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/70 text-white backdrop-blur-sm">
        Library
      </span>
    </div>

    <div className="relative bg-gray-200 rounded-3xl overflow-hidden border border-gray-300 group">
      <img
        src={campusImg}
        alt="Campus"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/70 text-white backdrop-blur-sm">
        Campus
      </span>
    </div>
  </div>
</div>

      </div>
    </section>
  );
}

export default Welcome;
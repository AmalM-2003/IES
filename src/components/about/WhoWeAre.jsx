import React from 'react';
import { Building2, Target, Eye } from 'lucide-react';
import { FaQuoteLeft } from 'react-icons/fa';

const WhoWeAre = () => {
  return (
    <section className="container mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <div className="space-y-6 lg:pr-8">
          <div className="flex items-center gap-3 text-emerald-600 mb-2">
            <Building2 className="w-8 h-8" />
            <span className="font-bold tracking-widest text-sm uppercase">Who we are</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            A credible and dependable institution.
          </h2>
          <p className="text-slate-700 text-lg leading-relaxed font-medium pt-4">
            We proudly claim that we are a credible and dependable banking service training institute of high reputation. We have already moulded more than <strong className="text-teal-900 font-extrabold">33,000+ bank employees</strong> within a span of 35 years. 
          </p>
          <p className="text-slate-700 text-lg leading-relaxed font-medium">
            So many vacancies are being expected in two or three years in different banks. We take up this challenge and plan a constant, aggressive move to impart instruction and skill for prospective bank employees. Not mere success, but distinction is our motto. Join IES with confidence and work hard with us to reap laurels.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-emerald-200 transition-all group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
            </div>
            <p className="text-slate-700 leading-relaxed font-medium">
              Our Mission of the institute is for the graduates with continuous coaching, regular test, discussion sessions with high standard expert faculties.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-teal-200 transition-all group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <Eye size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
            </div>
            <p className="text-slate-700 leading-relaxed font-medium">
              IES's vision is to provide a better future to the graduates who are willing to work hard for achieving a dream life.
            </p>
          </div>
          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 relative mt-8">
            <FaQuoteLeft className="absolute top-6 right-8 text-emerald-200 text-4xl" />
            <p className="italic font-bold text-teal-950 text-xl leading-relaxed relative z-10 pr-8">
              "Our mission is to empower students to shape successful and fulfilling careers."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default WhoWeAre;
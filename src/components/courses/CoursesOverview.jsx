import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaArrowRight, FaWhatsapp } from 'react-icons/fa';

export default function CourseOverview({ shortName, overview, batchInfo }) {
  return (
    <section className="py-16 bg-white border-b border-slate-200/70">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">
              Program Overview
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Why Choose {shortName} Exams?
            </h2>
            {overview.map((para, idx) => (
              <p key={idx} className="text-slate-600 leading-relaxed text-base">
                {para}
              </p>
            ))}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/admissions"
                className="bg-emerald-700 hover:bg-emerald-400 text-slate-950 font-extrabold px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5 animate-[pulse_6s_ease-in-out_infinite] hover:animate-none hover:animate-none group"
              >
                Enroll in Next Batch
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/contact"
                className="bg-slate-100 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-slate-800 hover:text-teal-900 font-bold px-7 py-3.5 rounded-xl transition-all flex items-center gap-2"
              >
                <FaWhatsapp className="text-emerald-600 text-lg" />
                Chat with an Advisor
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-7 space-y-5">
            <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
              <FaClock className="text-teal-700" /> Batch Highlights
            </h3>
            <div className="space-y-3 text-sm">
              <div className="border-b border-slate-200 pb-3">
                <span className="block text-xs font-bold uppercase text-slate-400">Duration</span>
                <span className="font-bold text-slate-800">{batchInfo.duration}</span>
              </div>
              <div className="border-b border-slate-200 pb-3">
                <span className="block text-xs font-bold uppercase text-slate-400">Mode of Study</span>
                <span className="font-bold text-slate-800">{batchInfo.mode}</span>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-slate-400">Schedule</span>
                <span className="font-bold text-slate-800">{batchInfo.schedule}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
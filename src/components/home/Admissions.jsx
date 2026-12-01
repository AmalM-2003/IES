import React from "react";
import iesSteps from "../../data/iesPreparingSteps";
import { Link } from "react-router-dom";

const Admissions = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-teal-900 to-slate-900 rounded-[2.5rem] p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')]"></div>
          <div className="space-y-6 max-w-2xl relative z-10">
            <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full">
              Admissions Open 2026
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Secure your future. <br /> Enroll today.
            </h2>
            <p className="text-slate-200 text-lg leading-relaxed font-medium">
              Limited seats available per batch to ensure individual mentorship.
              Join our upcoming specialized banking, SSC, and railway batches.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/admissions"
                className="bg-emerald-500 hover:bg-emerald-400 text-teal-950 font-bold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-emerald-500/40"
              >
                Apply Now Online
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition-colors backdrop-blur-md border border-white/30 shadow-sm"
              >
                Chat with an Advisor
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-[450px] p-6 md:p-8 bg-white/5 rounded-3xl border border-white/20 backdrop-blur-md relative z-10 flex flex-col justify-between gap-6 shadow-inner">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                  Your Path to Selection
                </p>
                <h3 className="text-white font-bold text-lg tracking-wide mt-0.5">
                  How IES Prepares You
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/25 px-3 py-1 rounded-full">
                4 Steps
              </span>
            </div>

            <div className="relative space-y-4 pl-6 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-emerald-400 before:via-teal-400/50 before:to-transparent">
              {iesSteps.map((item) => (
                <div key={item.step} className="relative group">
                  <span className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-slate-900 border-2 border-emerald-400 flex items-center justify-center text-[9px] font-bold text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.4)]">
                    {item.step}
                  </span>
                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-300/85 mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">
                New Batches Starting Soon
              </span>
              <span className="text-emerald-300 font-bold">
                Offline &amp; Online
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;

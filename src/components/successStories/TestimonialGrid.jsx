import React from "react";
import {FaHistory,FaArrowRight} from "react-icons/fa";
import { Link } from "react-router-dom";
import instituteChapters from '../../data/instituteChapters';

const InstituteStoryGrid = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-emerald-100/60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-teal-100/50 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-slate-200/80">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-bold uppercase tracking-[0.18em] text-teal-800 mb-4">
              <FaHistory className="text-emerald-600" size={12} />
              Our Journey • IES Academy Kollam
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              The Story Behind{" "}
              <span className="bg-gradient-to-r from-teal-800 to-emerald-600 bg-clip-text text-transparent">
                IES Academy
              </span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              From a focused classroom in Kollam in 1990 to a trusted training
              hub across Kerala, every decade shaped how we mentor aspirants.
            </p>
          </div>
          <div className="flex items-center gap-5 bg-white/90 backdrop-blur-sm border border-emerald-200/80 shadow-sm px-6 py-4 rounded-2xl self-start lg:self-auto">
            <div className="text-4xl font-black bg-gradient-to-br from-teal-900 to-emerald-600 bg-clip-text text-transparent tabular-nums">
              1990
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">
                Established in Kollam
              </p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                35+ years of competitive exam training
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {instituteChapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <article
                key={chapter.id}
                className="group relative bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-xl hover:shadow-teal-950/10 hover:border-emerald-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-teal-800 via-emerald-500 to-teal-600 opacity-75 group-hover:opacity-100 transition-opacity" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-3 right-4 text-6xl font-black text-slate-100 group-hover:text-emerald-50 transition-colors tabular-nums"
                >
                  {chapter.year}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-900 to-emerald-700 text-emerald-200 flex items-center justify-center shadow-md shadow-teal-900/20 group-hover:scale-105 transition-transform duration-300">
                      <Icon size={18} />
                    </div>

                    <div className="text-right">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-[11px] font-bold text-teal-800">
                        {chapter.tag}
                      </span>
                      <p className="text-xs font-extrabold text-slate-400 mt-1 tabular-nums">
                        {chapter.year}
                      </p>
                    </div>
                  </div>

                  <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-teal-900 transition-colors leading-snug">
                    {chapter.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-2.5">
                    {chapter.description}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between mt-7 pt-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-400">
                    IES Academy Kollam
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
                </div>
              </article>
            );
          })}
        </div>

        <div className="relative mt-16 rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-8 sm:p-12 overflow-hidden shadow-xl shadow-teal-950/15">
          <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-teal-400/15 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-xl">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300 mb-2">
                Your Chapter Starts Here
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to write your own success story?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                Join upcoming classroom and online batches at IES Academy Kollam
                and build your preparation step by step.
              </p>
            </div>

            <Link
              to="/admissions"
              className="inline-flex items-center gap-2.5 shrink-0 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm px-8 py-4 rounded-2xl shadow-lg shadow-emerald-950/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Join the Next Batch</span>
              <FaArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstituteStoryGrid;
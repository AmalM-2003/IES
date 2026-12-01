import React from 'react';
import { FaBell } from 'react-icons/fa';

export default function ExamOverview() {
  return (
    <section id="overview" className="py-16 scroll-mt-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-teal-700 bg-teal-50 px-3 py-1 rounded-md">
              Complete Aspirant Handbook
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Understanding Competitive Government Exams in India
            </h2>
            <p className="text-base md:text-lg">
              Every year, lakhs of graduates and plus-two students across Kerala and India compete for secure, high-growth careers in the public sector. The three largest recruitment bodies—<strong>Banking (IBPS, SBI, RBI)</strong>, the <strong>Staff Selection Commission (SSC)</strong>, and the <strong>Railway Recruitment Board (RRB)</strong>—offer thousands of vacancies annually across clerical, officer, and technical cadres.
            </p>
            <p>
              Cracking these examinations does not require memorizing entire textbooks. Instead, success depends on <strong>conceptual clarity, speed, accuracy, and consistent mock test practice</strong>.
            </p>
          </div>

          {/* Live Notifications Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-teal-900 to-slate-900 p-7 rounded-3xl border border-teal-800 shadow-xl text-white">
            <h3 className="font-extrabold mb-5 uppercase tracking-wide text-sm flex items-center gap-2 text-emerald-400">
              <FaBell className="animate-pulse" /> Latest Exam Notifications
            </h3>
            <ul className="space-y-4">
              <li className="border-b border-teal-800/60 pb-3.5">
                <span className="text-[11px] text-teal-300 font-bold uppercase tracking-widest block mb-1">Oct 26, 2026</span>
                <p className="font-semibold text-sm text-white/95">IBPS Clerk Main Exam Admit Card Released</p>
              </li>
              <li className="border-b border-teal-800/60 pb-3.5">
                <span className="text-[11px] text-teal-300 font-bold uppercase tracking-widest block mb-1">Oct 20, 2026</span>
                <p className="font-semibold text-sm text-white/95">SSC CHSL Final Vacancy List Updated</p>
              </li>
              <li>
                <span className="text-[11px] text-teal-300 font-bold uppercase tracking-widest block mb-1">Oct 15, 2026</span>
                <p className="font-semibold text-sm text-white/95">RRB ALP Stage 2 Syllabus Modifications</p>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
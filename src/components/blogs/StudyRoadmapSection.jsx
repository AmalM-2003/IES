import React from 'react';
import { FaClock, FaLightbulb } from 'react-icons/fa';

export default function StudyRoadmapSection() {
  return (
    <section id="study-roadmap" className="py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-widest mb-2">
            <FaClock /> Structured Timeline
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900">
            The 90-Day General Preparation Roadmap
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="relative p-7 rounded-3xl bg-slate-50 border border-slate-200/70">
            <div className="w-10 h-10 rounded-full bg-teal-900 text-white font-extrabold flex items-center justify-center mb-4">1</div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">Days 1 – 30</span>
            <h3 className="font-bold text-slate-900 text-xl mt-1 mb-2">Foundation Phase</h3>
            <p className="text-sm">
              Complete basic concepts across all subjects. Focus on understanding methods rather than rushing. Solve 20–30 chapter-wise questions daily.
            </p>
          </div>

          <div className="relative p-7 rounded-3xl bg-slate-50 border border-slate-200/70">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center mb-4">2</div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Days 31 – 60</span>
            <h3 className="font-bold text-slate-900 text-xl mt-1 mb-2">Speed &amp; Sectional Tests</h3>
            <p className="text-sm">
              Shift to timed sectional tests and shortcut techniques. Start practicing Mains-level puzzles and Data Interpretation alongside daily Current Affairs.
            </p>
          </div>

          <div className="relative p-7 rounded-3xl bg-slate-50 border border-slate-200/70">
            <div className="w-10 h-10 rounded-full bg-teal-900 text-white font-extrabold flex items-center justify-center mb-4">3</div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">Days 61 – 90</span>
            <h3 className="font-bold text-slate-900 text-xl mt-1 mb-2">Full Mocks &amp; Analysis</h3>
            <p className="text-sm">
              Attempt 1 full-length mock test every alternate day. Spend twice as much time analyzing your mistakes and weak topics as you spent taking the test.
            </p>
          </div>
        </div>

        {/* Pro Tip Banner */}
        <div className="mt-8 bg-emerald-50 border border-emerald-200/70 p-6 rounded-2xl flex items-start gap-4 max-w-4xl mx-auto">
          <FaLightbulb className="text-emerald-600 text-2xl shrink-0 mt-0.5" />
          <p className="text-sm md:text-base text-slate-800 font-medium">
            <strong>Pro Tip on Negative Marking:</strong> Almost all Bank, SSC, and Railway exams carry a 0.25 (or 1/3rd) negative marking penalty. Never guess blindly—skipping a tricky question saves both time and hard-earned marks.
          </p>
        </div>
      </div>
    </section>
  );
}
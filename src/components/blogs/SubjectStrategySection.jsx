import React from 'react';
import { FaBookOpen } from 'react-icons/fa';

export default function SubjectStrategySection() {
  return (
    <section id="syllabus-strategy" className="py-20 bg-teal-950 text-white scroll-mt-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-widest mb-2">
              <FaBookOpen /> Core Syllabus Breakdown
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Subject-Wise Preparation Strategy
            </h2>
          </div>
          <p className="text-teal-200/80 text-sm max-w-md">
            Master these four pillars systematically to clear both Prelims speed-tests and Mains merit cutoffs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-teal-800/80 p-7 rounded-3xl hover:bg-white/10 transition-colors">
            <span className="text-emerald-400 font-extrabold text-xs uppercase tracking-widest">01 / Maths</span>
            <h3 className="text-xl font-bold text-white mt-1 mb-3">Quantitative Aptitude</h3>
            <p className="text-teal-100/80 text-sm leading-relaxed">
              Start by mastering calculation speed—tables up to 30, squares up to 40, cubes up to 20, and percentage-to-fraction conversions. Build a rock-solid base in <strong className="text-white">Percentage, Ratio, Profit &amp; Loss, Time &amp; Work, and Data Interpretation (DI)</strong> before moving to advanced geometry or trigonometry for SSC.
            </p>
          </div>

          <div className="bg-white/5 border border-teal-800/80 p-7 rounded-3xl hover:bg-white/10 transition-colors">
            <span className="text-emerald-400 font-extrabold text-xs uppercase tracking-widest">02 / Logic</span>
            <h3 className="text-xl font-bold text-white mt-1 mb-3">Reasoning Ability</h3>
            <p className="text-teal-100/80 text-sm leading-relaxed">
              The highest-scoring section. For Banking, dedicate 60% of your reasoning time to <strong className="text-white">Puzzles and Seating Arrangements</strong> along with Syllogism, Inequalities, and Blood Relations. For SSC and Railway, practice Coding-Decoding, Number Series, Analogy, and Mirror/Paper-folding visuals.
            </p>
          </div>

          <div className="bg-white/5 border border-teal-800/80 p-7 rounded-3xl hover:bg-white/10 transition-colors">
            <span className="text-emerald-400 font-extrabold text-xs uppercase tracking-widest">03 / Language</span>
            <h3 className="text-xl font-bold text-white mt-1 mb-3">English Language</h3>
            <p className="text-teal-100/80 text-sm leading-relaxed">
              Develop a daily 30-minute reading habit using editorials. Focus on Reading Comprehension, Cloze Tests, Error Spotting, and Para Jumbles. Grammar rules alone won&apos;t carry you—contextual vocabulary and reading speed are what clear cutoffs.
            </p>
          </div>

          <div className="bg-white/5 border border-teal-800/80 p-7 rounded-3xl hover:bg-white/10 transition-colors">
            <span className="text-emerald-400 font-extrabold text-xs uppercase tracking-widest">04 / GK</span>
            <h3 className="text-xl font-bold text-white mt-1 mb-3">General Awareness &amp; Current Affairs</h3>
            <p className="text-teal-100/80 text-sm leading-relaxed">
              Cover the last <strong className="text-white">6 months of Current Affairs</strong> thoroughly before any Mains exam. Pair daily news notes with Static GK (National Parks, Dams, Rivers, Indian Polity, and Banking/Financial Awareness) and revise weekly using quizzes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
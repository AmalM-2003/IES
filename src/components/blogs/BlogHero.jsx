import React from 'react';

export default function BlogHero() {
  return (
   <section className="bg-teal-900 text-white pt-12 pb-24 md:pt-16 md:pb-32 relative overflow-hidden flex items-center">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')]"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-10 -left-24 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
        <span className="inline-block py-1 px-4 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-400/30">
          IES Academy Resources
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
          The Ultimate Guide to <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Govt Exam Success.</span>
        </h1>
        <p className="text-teal-50 text-lg font-medium max-w-2xl mx-auto">
          Expert strategies, syllabus breakdowns, latest notifications, and preparation tips for Bank, SSC, and Railway exams in Kerala.
        </p>
      </div>
    </section>
  );
}
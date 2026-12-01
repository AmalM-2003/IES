import React from 'react';

export default function CourseHero({ badge, title }) {
  return (
    <section className="bg-teal-900 text-white py-14 md:py-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')]"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-10 -left-24 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
        {badge && (
          <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full mb-4">
            {badge}
          </span>
        )}
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
          {title}
        </h1>
      </div>
    </section>
  );
}
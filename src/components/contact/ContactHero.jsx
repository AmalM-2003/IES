import React from 'react';

const ContactHero = () => {
  return (
    <section className="bg-teal-900 text-white py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')]"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-10 -left-24 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
        <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full mb-6">
          Get In Touch
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
          We're Here to <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-200">Help</span>
        </h1>
        <p className="text-teal-50 text-lg md:text-xl font-medium leading-relaxed">
          Have questions about our batches, fees, or study materials? Reach out to our expert counselors today.
        </p>
      </div>
    </section>
  );
}

export default ContactHero;
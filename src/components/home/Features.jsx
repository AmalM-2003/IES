import React from 'react';
import coreFeatures from '../../data/coreFeatures'

const Features = () => {
  return (
    <section className="py-24 container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Our Core Features</h2>
        <p className="text-slate-700 text-lg font-medium">Discover what makes IES Academy the preferred choice for competitive exam aspirants.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6.5 gap-y-11 mb-8">
        {coreFeatures.map((feature) => (
          <div 
            key={feature.id} 
            className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group flex flex-col relative"
          >
            <div className="h-48 overflow-hidden relative">
              <div className="absolute inset-0 bg-teal-900/10 group-hover:bg-transparent transition-colors z-10"></div>
              <img 
                src={feature.image} 
                alt={feature.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow text-center pb-8">
              <h3 className="font-extrabold text-xl text-slate-900 mb-3 leading-snug group-hover:text-teal-800 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed font-medium mt-auto">
                {feature.description}
              </p>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-600 z-20"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
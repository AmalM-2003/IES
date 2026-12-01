import React from 'react';
import steps from '../../data/admissionProcess'

const AdmissionProcess = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">How to Apply</h2>
          <p className="text-slate-600 font-medium">Three simple steps to start your preparation journey with us.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-gray-100 relative group hover: transition-all duration-300">
              <div className="absolute -top-5 -left-5 w-12 h-12 bg-teal-900 text-white rounded-full flex items-center justify-center font-bold text-xl border-4 border-slate-50 shadow-md">
                {step.id}
              </div>
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                <step.icon />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AdmissionProcess
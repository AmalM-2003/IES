import React, { useEffect } from 'react';
import AdmissionsHero from '../components/admissions/AdmisionsHero';
import AdmissionProcess from '../components/admissions/AdmissionProcess';
import UpcomingBatches from '../components/admissions/UpcomingBatches';
import AdmissionsForm from '../components/admissions/AdmissionsForm';

export default function Admissions() {
  useEffect(() => {

    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <AdmissionsHero />
      
      <div className="-mt-10 relative z-20">
        <AdmissionProcess />
      </div>
      <UpcomingBatches />
      <AdmissionsForm />
      <section className="bg-teal-900 py-16 text-center px-4">
        <h2 className="text-3xl font-extrabold text-white mb-6">Ready to start your preparation?</h2>
        <a 
          href="/contact" 
          className="inline-block bg-emerald-500 hover:bg-emerald-400 text-teal-900 font-bold px-8 py-4 rounded-xl transition-colors shadow-lg"
        >
          Contact Our Office
        </a>
      </section>
    </div>
  );
}
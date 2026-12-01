import react from 'react'

import { FaCheckCircle } from 'react-icons/fa';


const OnlineExamCard = () => {
  return (
    <section className="py-24 bg-white border-y border-slate-200">
      <div className="container mx-auto px-6 max-w-7xl text-center">
        <h2 className="text-sm font-bold text-teal-700 uppercase tracking-widest mb-3">
          Target Exams
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-16 tracking-tight">
          One Portal. All Major Exams.
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-left hover:border-teal-300 transition-colors">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-700 shadow-sm mb-6 font-black text-xl">
              ₹
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">
              Bank Exams
            </h4>
            <ul className="space-y-3">
              {[
                "IBPS RRB PO & Clerk",
                "SBI PO & Clerk",
                "RBI Assistant ",
        
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-slate-700 font-medium"
                >
                  <FaCheckCircle className="text-emerald-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-left hover:border-teal-300 transition-colors">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-700 shadow-sm mb-6 font-black text-xl">
              🏛️
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">
              SSC Exams/Railway
            </h4>
            <ul className="space-y-3">
              {[
                "SSC CGL",
                "SSC CHSL ",
                "SSC MTS ",
                "RRB NTPC",
                "Station Master"
              ,
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-slate-700 font-medium"
                >
                  <FaCheckCircle className="text-emerald-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-left hover:border-teal-300 transition-colors">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-700 shadow-sm mb-6 font-black text-xl">
               ₹
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">
              Insurance (LIC)
            </h4>
            <ul className="space-y-3">
              {[
                "LIC AAO",
                "LIC Assistant",
                "LIC Development Officer",
                "NICL",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-slate-700 font-medium"
                >
                  <FaCheckCircle className="text-emerald-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineExamCard
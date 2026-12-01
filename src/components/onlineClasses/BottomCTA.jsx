import react from "react";
import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa";

const BottomCTA = () => {
  return (
    <section className="py-20 bg-teal-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_2px,transparent_2px)] [background-size:24px_24px]"></div>
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
          Ready to secure your future?
        </h2>
        <p className="text-teal-100 font-medium text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Join thousands of successful students who achieved their dream
          government jobs through the IES Academy digital platform.
        </p>
        <Link
          to="/admissiond"
          className="bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:bg-emerald-400 text-slate-900 font-bold px-10 py-5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto mx-auto group text-lg"
        >
          Apply for Admission Today
          <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default BottomCTA;

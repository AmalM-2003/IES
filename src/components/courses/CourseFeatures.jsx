import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaChalkboardTeacher,
  FaCheckCircle,
  FaLayerGroup,
  FaArrowRight
} from 'react-icons/fa';

export default function CourseFeatures({ shortName, classFeatures }) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-teal-700 mb-2">
              <FaChalkboardTeacher /> The IES Academy Advantage
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4">
              How Our Classes Prepare You to Clear the Cutoff
            </h2>
            <p className="text-slate-600 mb-6">
              We focus on consistent practice, exam-level testing, and personal mentorship rather than passive lectures. Every student gets structured access to:
            </p>

            <ul className="space-y-3.5">
              {classFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-slate-800 font-medium">
                  <FaCheckCircle className="text-emerald-600 mt-1 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-teal-800 to-teal-950 text-white p-8 md:p-10 rounded-3xl shadow-xl">
            <FaLayerGroup className="text-emerald-400 text-3xl mb-4" />
            <h3 className="text-2xl font-extrabold mb-3">
              Ready to Start Your {shortName} Preparation?
            </h3>
            <p className="text-teal-100/85 text-sm leading-relaxed mb-6">
              Reserve your seat in our upcoming classroom or live online batch at IES Academy, Kollam.
            </p>
            <Link
              to="/admissions"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-3.5 rounded-xl transition-colors animate-[bounce_6s_infinite]"
            >
              Apply Online Now <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
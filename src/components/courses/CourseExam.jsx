import React from 'react';
import { FaAward } from 'react-icons/fa';

export default function CourseExams({ exams }) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-teal-700 mb-2">
            <FaAward /> Target Examinations
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Exams Covered in This Program
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exams.map((exam, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-sm hover:border-teal-300 transition-colors"
            >
              <h3 className="text-xl font-extrabold text-teal-900 mb-3">
                {exam.name}
              </h3>
              <div className="space-y-2 text-sm mb-4">
                <p>
                  <strong className="text-slate-900">Eligibility:</strong> {exam.eligibility}
                </p>
                <p>
                  <strong className="text-slate-900">Selection Process:</strong> {exam.stages}
                </p>
              </div>
              <p className="text-sm text-slate-600 bg-teal-50/60 border border-teal-100 p-3.5 rounded-xl">
                {exam.highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { FaBookOpen } from 'react-icons/fa';

export default function CourseSyllabus({ syllabus }) {
  return (
    <section className="py-16 bg-teal-950 text-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-400 mb-2">
            <FaBookOpen /> Core Curriculum
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold">
            Subject-Wise Syllabus Coverage
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {syllabus.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-teal-800/80 p-7 rounded-3xl"
            >
              <h3 className="text-lg font-bold text-emerald-400 mb-2">
                {item.subject}
              </h3>
              <p className="text-sm text-teal-100/85 leading-relaxed">
                {item.topics}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
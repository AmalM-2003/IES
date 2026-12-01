import React from 'react';
import { FaLandmark } from 'react-icons/fa';

export default function SscExamSection() {
  return (
    <section id="ssc-exams" className="w-full py-16 scroll-mt-16">
      <div className="w-full px-6 md:px-12 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-widest mb-2">
            <FaLandmark /> Central Government Roles
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
            Staff Selection Commission (SSC) Exams
          </h2>
          <p className="text-sm md:text-base">
            SSC recruits staff for Group B (Non-Gazetted) and Group C posts across Central Government ministries, Income Tax, Customs, CBI, and MEA.
          </p>
        </div>

        <div className="w-full bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-teal-950 text-white">
                  <th className="p-4 md:p-6 font-bold">Exam Name</th>
                  <th className="p-4 md:p-6 font-bold">Qualification</th>
                  <th className="p-4 md:p-6 font-bold">Key Focus Areas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 md:p-6 font-extrabold text-teal-900">SSC CGL</td>
                  <td className="p-4 md:p-6 font-medium">Graduation</td>
                  <td className="p-4 md:p-6">Quant (Arithmetic + Advance), Reasoning, English, GK</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 md:p-6 font-extrabold text-teal-900">SSC CHSL</td>
                  <td className="p-4 md:p-6 font-medium">12th Pass (Plus Two)</td>
                  <td className="p-4 md:p-6">General Intelligence, English, Quant, General Awareness</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 md:p-6 font-extrabold text-teal-900">SSC MTS &amp; GD</td>
                  <td className="p-4 md:p-6 font-medium">10th Pass (SSLC)</td>
                  <td className="p-4 md:p-6">Basic Maths, Reasoning, General Awareness, English</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
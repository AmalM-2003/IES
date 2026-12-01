import React from "react";
import {
  FaArrowRight,
  FaCheckCircle,
  FaLaptopHouse,
  FaUniversity,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import Explore_online from "../../assets/images/Explore_Courses/Explore Online.webp";
import Explore_offline from "../../assets/images/Explore_Courses/Explore Offline.webp";

export default function ExploreCourses() {
  const navigate = useNavigate();

  const onlineFeatures = [
    "High-quality video lectures by expert faculty",
    "HD recorded backups available 24/7",
    "Practice past exam papers to master real exam patterns and difficulty levels.",
    "Targeted GK, Banking, and Current Affairs for Mains.",
  ];

  const campusFeatures = [
    "Face-to-face mentorship and doubt clearing",
    "Strict, distraction-free academic environment",
    "Printed premium study materials & workbooks",
    "Full access to the institute's physical library",
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="lg:max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-1 bg-teal-600 rounded-full"></div>
              <h2 className="text-sm font-bold text-teal-700 uppercase tracking-widest">
                Academic Programs
              </h2>
            </div>
            <h3 className="text-3xl md:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Choose Your Learning <br className="hidden lg:block" /> Pathway.
            </h3>
          </div>

          <div className="lg:max-w-lg border-l-2 border-slate-200 pl-6 md:pl-8 py-2">
            <p className="text-slate-600 text-lg font-medium leading-relaxed">
              Whether you prefer the flexibility of digital learning or the
              focus of a traditional classroom, our proven methodology ensures
              your success in Bank, SSC, and Railway exams.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm shadow-xl shadow-emerald-700/30 flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <img
                src={Explore_online}
                alt="Student studying online"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-teal-900 text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded bg-opacity-90 backdrop-blur-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Admissions Open
              </div>
            </div>

            <div className="p-8 md:p-10 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-teal-50 text-teal-700 rounded-lg">
                  <FaLaptopHouse size={24} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">
                 Online Classes
                </h4>
              </div>
              <p className="text-slate-600 font-medium mb-8 leading-relaxed">
                Our flagship digital program designed for working professionals
                and out-station students. Experience our complete curriculum
                from anywhere.
              </p>

              <ul className="space-y-4 mb-10 flex-1">
                {onlineFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FaCheckCircle
                      className="text-emerald-500 mt-1 shrink-0"
                      size={16}
                    />
                    <span className="text-slate-700 font-medium text-sm leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("/admissions")}
                className="w-full bg-teal-900 animate-[pulse_5s_cubic-bezier(0.4,0,0.6,1)_infinite] shadow-[0_0_20px_rgba(13,148,136,0.6)] hover:bg-teal-800 text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Enroll Online{" "}
                <FaArrowRight className="group-hover:translate-x-1 transition-transform text-sm" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm shadow-xl shadow-emerald-700/30 flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <img
                src={Explore_offline}
                alt="Classroom coaching"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 md:p-10 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-slate-50 text-slate-700 rounded-lg border border-slate-100">
                  <FaUniversity size={24} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">
                  Campus Direct
                </h4>
              </div>
              <p className="text-slate-600 font-medium mb-8 leading-relaxed">
                The traditional, highly-focused classroom experience at our
                Kollam campus. Perfect for students seeking deep immersion and
                physical mentoring.
              </p>

              <ul className="space-y-4 mb-10 flex-1">
                {campusFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FaCheckCircle
                      className="text-emerald-500 mt-1 shrink-0"
                      size={16}
                    />
                    <span className="text-slate-700 font-medium text-sm leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("/success")}
                className="w-full bg-white animate-[pulse_5s_cubic-bezier(0.4,0,0.6,1)_infinite] shadow-[0_0_15px_rgba(13,148,136,0.6)] hover:bg-slate-50 text-teal-900 font-bold py-4 rounded-xl border-2 border-teal-900 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Visit Campus{" "}
                <FaArrowRight className="group-hover:translate-x-1 transition-transform text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

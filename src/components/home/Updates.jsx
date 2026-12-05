import React, { useState } from "react";
import {FaBell, FaArrowRight } from "react-icons/fa";
import updatesList from "../../data/updatesData";
import UpdatesPopup from "./UpdatesPopup";
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";

const Updates = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const navigate = useNavigate();

  return (
    <>
      <section className="bg-white py-24 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Exam Dates & Updates
              </h2>
              <p className="text-slate-700 leading-relaxed font-medium">
                Stay updated with the latest exam schedules, recruitment
                notifications, and top achievers from our recent batches.
              </p>

              <div className="pt-6">
                <h3 className="inline-block bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                  Courses We Offer
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Bank Exams", "Insurance", "Railway Boards", "SSC"].map(
                    (cat, i) => (
                      <button
                        key={i}
                        onClick={() => navigate("/courses")}
                        className="px-4 py-2 bg-slate-100 text-slate-800 rounded-full text-sm font-bold border border-slate-200 hover:bg-emerald-100 hover:text-emerald-800 hover:border-emerald-300 transition-all cursor-pointer"
                      >
                        {cat}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              {updatesList.slice(-3).reverse().map((update) => (
                <div
                  key={update.id}
                  className="group bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg hover:border-emerald-300 transition-all duration-300 flex items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                      <FaBell size={18} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-500 mb-1 block uppercase">
                        Recent Update
                      </span>
                      <h3 className="font-bold text-slate-900 text-lg leading-snug group-hover:text-teal-800 transition-colors">
                        {update.title}
                      </h3>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-teal-100 group-hover:text-teal-700 transition-colors opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 duration-300">
                    <FaArrowRight size={12} />
                  </div>
                </div>
              ))}

              {updatesList.length > 3 && (
                <button
                  onClick={() => setIsPopupOpen(true)}
                  className="w-full mt-4 py-4 rounded-2xl border-2 border-dashed border-gray-300 text-slate-700 font-bold hover:border-emerald-400 hover:text-emerald-700 hover:bg-emerald-50 transition-all cursor-pointer"
                >
                  Load All Updates
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <UpdatesPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        updatesList={updatesList}
      />
    </>
  );
};

export default Updates;

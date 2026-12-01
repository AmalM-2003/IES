import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaUniversity, FaLandmark, FaTrain, FaArrowRight, FaTimes, FaLaptopHouse } from 'react-icons/fa';

const POPUP_DELAY_MS = 5000;
let hasShownPopup = false;

const careerOptions = [
  {
    title: 'Bank',
    subtitle: 'IBPS, SBI, RBI',
    icon: FaUniversity,
  },
  {
    title: 'SSC / Railway',
    subtitle: 'CGL, CHSL, MTS, NTPC & Station Master',
    icon: FaTrain,
  
  },
  {
    title: 'Insurance',
    subtitle: 'LIC AAO, LIC Assistant, LIC DO & NICL',
    icon: FaLandmark,
  },
];

const CareerPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (hasShownPopup || location.pathname === '/admissions') return;

    const timer = setTimeout(() => {
      hasShownPopup = true;
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleSelect = (course) => {
    setIsOpen(false);
    navigate('/admissions', { state: { selectedCourse: course } });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-teal-900 text-white px-8 pt-8 pb-7 relative">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close popup"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <FaTimes size={16} />
          </button>

          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-300 bg-white/10 px-3.5 py-1.5 rounded-full mb-4">
            Admissions Open
          </span>
          <h3 className="text-3xl font-extrabold leading-tight">
            Aiming for a Government Job?
          </h3>
          <p className="text-base text-teal-100 mt-2">
            Select your target exam sector to explore upcoming batches and admission details.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-200 bg-white/10 px-4 py-2 rounded-xl">
            <FaLaptopHouse size={16} />
            <span>Both Online &amp; Offline classes are available.</span>
          </div>
        </div>

        <div className="p-8 space-y-4">
          {careerOptions.map(({ title, subtitle, icon: Icon }) => (
            <button
              key={title}
              type="button"
              onClick={() => handleSelect(title)}
              className="w-full flex items-center justify-between p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-400 transition-all duration-200 group text-left cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-900/10 text-teal-900 group-hover:bg-teal-900 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                  <Icon size={22} />
                </div>
                <div>
                  <div className="text-lg font-bold text-slate-900">{title}</div>
                  <div className="text-sm text-slate-500 font-medium">{subtitle}</div>
                </div>
              </div>
              <FaArrowRight
                size={16}
                className="text-slate-400 group-hover:text-teal-900 group-hover:translate-x-1 transition-all"
              />
            </button>
          ))}

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-full pt-2 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareerPopup;
import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaExpandAlt } from 'react-icons/fa';

const ResultSlider = ({ posters = [], onImageClick }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!posters.length) return null;

  const total = posters.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const getPosition = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="relative max-w-6xl mx-auto px-4 py-6 select-none">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-emerald-400/20 blur-3xl rounded-full" />
      <div className="relative h-[380px] sm:h-[460px] md:h-[520px] flex items-center justify-center overflow-hidden">
        {posters.map((poster, index) => {
          const pos = getPosition(index);
          const isCenter = pos === 0;
          const isLeft = pos === -1;
          const isRight = pos === 1;
          const isVisible = isCenter || isLeft || isRight;

          return (
            <div
              key={poster.id}
              onClick={() => {
                if (isCenter) {
                  onImageClick(poster.src);
                } else {
                  setActiveIndex(index);
                }
              }}
              className={`absolute transition-all duration-500 ease-out cursor-pointer rounded-2xl overflow-hidden bg-white ${
                isCenter
                  ? 'z-30 w-[82vw] sm:w-[460px] md:w-[520px] scale-100 opacity-100 shadow-2xl shadow-emerald-900/15 ring-2 ring-emerald-500/40 border-4 border-white group'
                  : isLeft
                  ? 'z-20 w-[70vw] sm:w-[400px] md:w-[440px] -translate-x-[58%] sm:-translate-x-[68%] scale-[0.82] opacity-55 hover:opacity-80 shadow-xl border-2 border-white/80 blur-[0.5px] hover:blur-0'
                  : isRight
                  ? 'z-20 w-[70vw] sm:w-[400px] md:w-[440px] translate-x-[58%] sm:translate-x-[68%] scale-[0.82] opacity-55 hover:opacity-80 shadow-xl border-2 border-white/80 blur-[0.5px] hover:blur-0'
                  : 'z-10 scale-75 opacity-0 pointer-events-none'
              }`}
              style={{ visibility: isVisible ? 'visible' : 'hidden' }}
            >
              <img
                src={poster.src}
                alt={poster.alt || `Student Result ${index + 1}`}
                className="w-full max-h-[340px] sm:max-h-[420px] md:max-h-[480px] object-contain bg-slate-50 transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {isCenter && (
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-slate-900/75 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaExpandAlt className="text-emerald-400 text-[10px]" />
                  <span>View Full</span>
                </div>
              )}
            </div>
          );
        })}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Result"
          className="absolute left-1 sm:left-4 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-md border border-emerald-100 text-slate-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer"
        >
          <FaChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Result"
          className="absolute right-1 sm:right-4 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-md border border-emerald-100 text-slate-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer"
        >
          <FaChevronRight size={18} />
        </button>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-100 shadow-sm">
          {posters.map((poster, index) => (
            <button
              key={poster.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to result ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index
                  ? 'w-7 bg-gradient-to-r from-emerald-500 to-teal-500 shadow-sm shadow-emerald-500/40'
                  : 'w-2 bg-slate-300 hover:bg-emerald-300'
              }`}
            />
          ))}
        </div>

        <span className="text-xs font-bold tracking-wider text-slate-500">
          <span className="text-emerald-600">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>{' '}
          / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

export default ResultSlider;
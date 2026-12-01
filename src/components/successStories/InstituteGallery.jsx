// import React, { useRef, useState } from "react";
// import {
//   FaExpand,
//   FaImages,
//   FaAward,
//   FaChevronLeft,
//   FaChevronRight,
// } from "react-icons/fa";
// import ImageModal from "./ImageModal";
// import ResultSlider from "./ResultSlider";

// import instituteImages from "../../data/instituteImages";
// import resultPosters from "../../data/resultPosters";

// const InstituteGallery = () => {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const extraStripRef = useRef(null);

//   const featuredImage = instituteImages[0];
//   const secondaryImages = instituteImages.slice(1, 5);
//   const extraImages = instituteImages.slice(5);

//   const scrollExtraStrip = (direction) => {
//     if (!extraStripRef.current) return;
//     const offset = direction === "left" ? -320 : 320;
//     extraStripRef.current.scrollBy({ left: offset, behavior: "smooth" });
//   };

//   return (
//     <>
//       <section className="container mx-auto px-4 sm:px-6 max-w-6xl mb-24 space-y-20">
//         <div>
//           <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
//             <div className="max-w-2xl">
//               <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full mb-3">
//                 <FaImages className="text-emerald-600" />
//                 Campus &amp; Culture
//               </span>
//               <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
//                 Life at IES Academy
//               </h2>
//               <p className="mt-2.5 text-slate-600 text-sm md:text-base leading-relaxed">
//                 Experience our focused classrooms, practice labs, and library
//                 spaces where aspirants build consistency every day.
//               </p>
//             </div>
//             <span className="text-xs font-semibold text-slate-500 shrink-0">
//               Click any photo to view full size
//             </span>
//           </div>

//           {instituteImages.length > 0 && (
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
//               {featuredImage && (
//                 <button
//                   type="button"
//                   onClick={() => setSelectedImage(featuredImage)}
//                   className="lg:col-span-6 group relative min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-emerald-950/10 transition-all duration-300 cursor-pointer text-left"
//                 >
//                   <img
//                     src={featuredImage.src || featuredImage.image || featuredImage}
//                     alt={featuredImage.alt || featuredImage.title || "Life at IES Academy"}
//                     loading="lazy"
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

//                   <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-slate-800 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center shadow transition-colors">
//                     <FaExpand className="text-xs" />
//                   </span>

//                   <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
//                     <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-1">
//                       Featured Campus View
//                     </span>
//                     <p className="text-base sm:text-lg font-bold text-white leading-snug">
//                       {featuredImage.title || featuredImage.alt || "IES Academy Kollam"}
//                     </p>
//                   </div>
//                 </button>
//               )}

//               <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {secondaryImages.map((img, idx) => (
//                   <button
//                     key={img.id || idx}
//                     type="button"
//                     onClick={() => setSelectedImage(img)}
//                     className="group relative aspect-[4/3] sm:aspect-auto sm:min-h-[198px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all duration-300 cursor-pointer text-left"
//                   >
//                     <img
//                       src={img.src || img.image || img}
//                       alt={img.alt || img.title || `Campus snapshot ${idx + 2}`}
//                       loading="lazy"
//                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
//                       {/* <p className="text-xs sm:text-sm font-bold text-white line-clamp-1">
//                         {img.title || img.alt || "Campus Moment"}
//                       </p> */}
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {extraImages.length > 0 && (
//             <div className="mt-4 relative group/strip">
//               <button
//                 type="button"
//                 onClick={() => scrollExtraStrip("left")}
//                 aria-label="Scroll extra photos left"
//                 className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white/95 hover:bg-emerald-600 text-slate-700 hover:text-white border border-slate-200 shadow-md transition-colors absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
//               >
//                 <FaChevronLeft className="text-xs" />
//               </button>

//               <div
//                 ref={extraStripRef}
//                 className="flex gap-3 overflow-x-auto scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
//               >
//                 {extraImages.map((img, idx) => (
//                   <button
//                     key={img.id || `extra-${idx}`}
//                     type="button"
//                     onClick={() => setSelectedImage(img)}
//                     className="group relative w-44 sm:w-52 aspect-video flex-shrink-0 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 hover:border-emerald-400 transition-all cursor-pointer"
//                   >
//                     <img
//                       src={img.src || img.image || img}
//                       alt={img.alt || img.title || `More campus photo ${idx + 1}`}
//                       loading="lazy"
//                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                     />
//                   </button>
//                 ))}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => scrollExtraStrip("right")}
//                 aria-label="Scroll extra photos right"
//                 className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white/95 hover:bg-emerald-600 text-slate-700 hover:text-white border border-slate-200 shadow-md transition-colors absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
//               >
//                 <FaChevronRight className="text-xs" />
//               </button>
//             </div>
//           )}
//         </div>

//         <div className="bg-emerald-50/45 border border-emerald-300/80 rounded-3xl p-6 sm:p-10 md:p-12">
//           <div className="text-center max-w-2xl mx-auto mb-10">
//             <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 bg-white border border-emerald-200/80 px-3.5 py-1.5 rounded-full mb-3">
//               <FaAward className="text-emerald-600" />
//               Achiever Wall
//             </span>
//             <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
//               Our Expanding Family
//             </h3>
//             <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
//               From our flagship center in Kollam to a growing network of
//               dedicated learners and achievers, every milestone brings more
//               aspirants closer to their dream government careers.
//             </p>
//           </div>

//           <ResultSlider
//             posters={resultPosters}
//             onImageClick={setSelectedImage}
//           />
//         </div>
//       </section>

//       <ImageModal
//         selectedImage={selectedImage}
//         onClose={() => setSelectedImage(null)}
//       />
//     </>
//   );
// };

// export default InstituteGallery;

import React, { useState } from "react";
import { FaExpand, FaImages, FaAward } from "react-icons/fa";
import ImageModal from "./ImageModal";
import ResultSlider from "./ResultSlider";

import instituteImages from "../../data/instituteImages";
import resultPosters from "../../data/resultPosters";

const INITIAL_EXTRA_LIMIT = 3;

const getImageSrc = (item) =>
  typeof item === "string" ? item : item?.src || item?.image || "";

const getImageAlt = (item, fallback) =>
  typeof item === "string" ? fallback : item?.alt || item?.title || fallback;

const InstituteGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showAllExtra, setShowAllExtra] = useState(false);

  const featuredImage = instituteImages[0];
  const secondaryImages = instituteImages.slice(1, 5);
  const extraImages = instituteImages.slice(5);
  const visibleExtraImages = showAllExtra
    ? extraImages
    : extraImages.slice(0, INITIAL_EXTRA_LIMIT);

  return (
    <>
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl mb-24 space-y-20">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full mb-3">
                <FaImages className="text-emerald-600" />
                Campus &amp; Culture
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Life at IES Academy
              </h2>
              <p className="mt-2.5 text-slate-600 text-sm md:text-base leading-relaxed">
                Experience our focused classrooms, practice labs, and library
                spaces where aspirants build consistency every day.
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500 shrink-0">
              Click any photo to view full size
            </span>
          </div>

          {instituteImages.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {featuredImage && (
                <button
                  type="button"
                  onClick={() => setSelectedImage(featuredImage)}
                  className="lg:col-span-6 group relative min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-3xl overflow-hidden bg-slate-200/70 animate-pulse border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-emerald-950/10 transition-all duration-300 cursor-pointer text-left"
                >
                  <img
                    src={getImageSrc(featuredImage)}
                    alt={getImageAlt(featuredImage, "Life at IES Academy")}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    onLoad={(e) =>
                      e.currentTarget.parentElement?.classList.remove("animate-pulse")
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                  <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-slate-800 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center shadow transition-colors">
                    <FaExpand className="text-xs" />
                  </span>

                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-1">
                      Featured Campus View
                    </span>
                    <p className="text-base sm:text-lg font-bold text-white leading-snug">
                      {featuredImage.title ||
                        featuredImage.alt ||
                        "IES Academy Kollam"}
                    </p>
                  </div>
                </button>
              )}

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {secondaryImages.map((img, idx) => (
                  <button
                    key={img.id || idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className="group relative aspect-[4/3] sm:aspect-auto sm:min-h-[198px] rounded-2xl overflow-hidden bg-slate-200/70 animate-pulse border border-slate-200/80 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all duration-300 cursor-pointer text-left"
                  >
                    <img
                      src={getImageSrc(img)}
                      alt={getImageAlt(img, `Campus snapshot ${idx + 2}`)}
                      loading="eager"
                      decoding="async"
                      onLoad={(e) =>
                        e.currentTarget.parentElement?.classList.remove(
                          "animate-pulse"
                        )
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {extraImages.length > 0 && (
            <>
              <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 list-none p-0 m-0">
                {visibleExtraImages.map((img, idx) => (
                  <li key={img.id || `extra-${idx}`}>
                    <button
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className="group relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-200/70 animate-pulse border border-slate-200/80 hover:border-emerald-400 transition-all cursor-pointer block"
                    >
                      <img
                        src={getImageSrc(img)}
                        alt={getImageAlt(img, `More campus photo ${idx + 1}`)}
                        loading="lazy"
                        decoding="async"
                        onLoad={(e) =>
                          e.currentTarget.parentElement?.classList.remove(
                            "animate-pulse"
                          )
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  </li>
                ))}
              </ul>

              {extraImages.length > INITIAL_EXTRA_LIMIT && (
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllExtra((prev) => !prev)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-4 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    {showAllExtra
                      ? "Show fewer photos"
                      : `Show all campus photos`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <div className="bg-emerald-50/45 border border-emerald-300/80 rounded-3xl p-6 sm:p-10 md:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 bg-white border border-emerald-200/80 px-3.5 py-1.5 rounded-full mb-3">
              <FaAward className="text-emerald-600" />
              Achiever Wall
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Expanding Family
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              From our flagship center in Kollam to a growing network of
              dedicated learners and achievers, every milestone brings more
              aspirants closer to their dream government careers.
            </p>
          </div>

          <ResultSlider
            posters={resultPosters}
            onImageClick={setSelectedImage}
          />
        </div>
      </section>

      <ImageModal
        selectedImage={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
};

export default InstituteGallery;
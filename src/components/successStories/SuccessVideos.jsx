import React, { useState, useRef } from "react";
import { FaPlay, FaYoutube, FaArrowRight } from "react-icons/fa";
import successVideos from "../../data/successVideos";

const SuccessVideos = () => {
  const [activeVideo, setActiveVideo] = useState(successVideos[0] || null);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef(null);

  if (!activeVideo) return null;

  const handleSelectVideo = (video) => {
    setActiveVideo(video);
    setIsPlaying(true);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section className="py-16 px-4 sm:px-6 bg-white">
      <div className="container mx-auto max-w-6xl bg-emerald-50/45 border border-emerald-200/80 rounded-3xl p-6 sm:p-10 md:p-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-emerald-200/60">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Student Success Stories
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Stories That Inspire
            </h2>
            <p className="mt-2 text-slate-600 text-sm md:text-base">
              Hear directly from some of our achievers at IES Academy Kollam as 
              they share their preparation journey and exam milestones.
            </p>
          </div>

          <a
            href="https://www.youtube.com/channel/UCrsHG0k6P-pZwpKf2M3qRxA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start md:self-auto bg-white hover:bg-emerald-600 text-slate-800 hover:text-white border border-emerald-200 hover:border-emerald-600 font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 group shrink-0"
          >
            <FaYoutube className="text-red-600 group-hover:text-white text-base transition-colors" />
            <span>YouTube Channel</span>
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div
          ref={playerRef}
          className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-emerald-200/70 rounded-2xl overflow-hidden shadow-sm mb-8"
        >
          <div className="lg:col-span-7 relative aspect-video bg-slate-900">
            {isPlaying ? (
              <iframe
                key={activeVideo.id}
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="group relative w-full h-full block cursor-pointer text-left"
                aria-label={`Play ${activeVideo.title}`}
              >
                <img
                  src={`https://img.youtube.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`}
                  alt={activeVideo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/25 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-white/95 text-emerald-600 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                    <FaPlay className="ml-1 text-lg" />
                  </span>
                </div>
                {activeVideo.duration && (
                  <span className="absolute bottom-3 right-3 bg-slate-950/75 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {activeVideo.duration}
                  </span>
                )}
              </button>
            )}
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full">
                  {activeVideo.category}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Now Featured
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {activeVideo.title}
              </h3>

              {activeVideo.instructor && (
                <p className="mt-3 text-sm font-semibold text-emerald-700">
                  {activeVideo.instructor}
                </p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                <FaPlay className="text-xs" />
                <span>{isPlaying ? "Playing Now" : "Watch Story"}</span>
              </button>

              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors"
              >
                Open on YouTube ↗
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {successVideos.map((video) => {
            const isSelected = activeVideo.id === video.id;

            return (
              <button
                key={video.id}
                type="button"
                onClick={() => handleSelectVideo(video)}
                className={`group w-full text-left flex items-center gap-4 p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-white border-emerald-500 ring-1 ring-emerald-500/20 shadow-sm"
                    : "bg-white/75 hover:bg-white border-emerald-200/60 hover:border-emerald-300"
                }`}
              >
                <div className="relative w-32 sm:w-36 aspect-video rounded-xl overflow-hidden bg-slate-900 shrink-0">
                  <img
                    src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shadow transition-transform group-hover:scale-110 ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-white/95 text-emerald-600"
                      }`}
                    >
                      <FaPlay className="ml-0.5 text-[10px]" />
                    </span>
                  </div>
                  {video.duration && (
                    <span className="absolute bottom-1.5 right-1.5 bg-slate-950/80 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
                      {video.duration}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1 pr-1">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                    <span className="truncate">{video.category}</span>
                    {isSelected && (
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">
                        Playing
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors">
                    {video.title}
                  </h4>
                  {video.instructor && (
                    <p className="text-xs text-slate-500 truncate mt-1">
                      {video.instructor}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SuccessVideos;
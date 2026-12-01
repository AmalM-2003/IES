import React, { useState } from "react";
import { FaPlay, FaClock, FaYoutube, FaArrowRight } from "react-icons/fa";
import { videosData } from "../../data/videosData";

const VideoGallery = () => {
  const [playingId, setPlayingId] = useState(null);

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <FaYoutube className="text-red-600 text-sm" /> Demo Classes & Guides
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
            Watch Our Free Session Videos
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Explore exam strategies, shortcut techniques, and sample classes
            from our Kollam faculty.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {videosData.map((video) => {
            const isPlaying = playingId === video.id;

            return (
              <div
                key={video.id}
                className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-video bg-slate-900">
                  {isPlaying ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingId(video.id)}
                      className="group relative w-full h-full block cursor-pointer text-left"
                      aria-label={`Play ${video.title}`}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full bg-emerald-500 group-hover:bg-emerald-400 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <FaPlay className="ml-1 text-base" />
                        </span>
                      </div>

                      <span className="absolute bottom-3 right-3 bg-slate-950/80 text-white text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                        <FaClock className="text-emerald-400 text-[10px]" />
                        {video.duration}
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md mb-2.5">
                      {video.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug mb-2">
                      {video.title}
                    </h3>
                  </div>
                  <p className="text-xs font-medium text-slate-500 pt-2 border-t border-slate-100">
                    By {video.instructor}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.youtube.com/channel/UCrsHG0k6P-pZwpKf2M3qRxA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm md:text-base pl-3 pr-6 py-2.5 rounded-xl shadow-lg shadow-emerald-600/25 hover:-translate-y-0.5 transition-all group"
          >
            <span className="w-9 h-8 rounded-lg bg-red-600 flex items-center justify-center shadow-sm">
              <FaYoutube className="text-lg text-white" />
            </span>
            <span>For More Videos, Visit Our YouTube Channel</span>
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default VideoGallery;
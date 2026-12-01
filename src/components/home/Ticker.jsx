import React from 'react';
import updatesList from '../../data/UpdatesData'

const Ticker = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-3 mt-2">
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-full px-4 py-2 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm animate-[bounce_4s_ease-in-out_infinite]">
          <div className="flex items-center gap-4">
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
              New Update
            </span>
            <p className="text-sm font-bold text-teal-950">
              {updatesList[updatesList.length - 1]?.title}
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-1 rounded-full text-sm font-semibold shadow-sm border border-gray-200 cursor-pointer hover:bg-gray-50 transition">
            <span className="text-slate-800">Bank | Insurance</span>
            {/* <span className="text-emerald-600 text-[10px]">▼</span> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ticker;
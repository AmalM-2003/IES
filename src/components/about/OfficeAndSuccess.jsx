import React from 'react';
import { Users } from 'lucide-react';
import { FaFacebookF, FaInstagram,FaYoutube ,FaTelegram } from 'react-icons/fa';
import updatesList from '../../data/updatesData'

const OfficeAndSuccess = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-200 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-teal-600"></div>
            
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-xl">IES</div>
                <div>
                  <h3 className="font-extrabold text-2xl text-slate-900 leading-none">KOLLAM</h3>
                  <span className="text-xs text-emerald-600 font-bold tracking-widest uppercase">Head Office</span>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                We proudly claim that we are a credible and dependable banking service training institute with a high reputation. We have already moulded more than 33,000 bank employees within a span of 35 years.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="font-bold text-slate-900 text-sm mb-3 uppercase tracking-wider">Office Hours</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600 font-medium">Mon – Sat</span>
                  <span className="text-teal-900 font-bold">9:00 AM – 5:30 PM</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600 font-medium">Sunday</span>
                  <span className="text-red-500 font-bold">Closed</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-4 uppercase tracking-wider">Connect With Us</h4>
              <div className="flex items-center gap-4.5">
                <a href="https://www.facebook.com/ieskollamofficial/" className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-full transition-colors"><FaFacebookF size={16} /></a>
                <a href="https://www.instagram.com/ies.kollam/?hl=en" className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-full transition-colors"><FaInstagram size={16} /></a>
                <a href="https://www.youtube.com/channel/UCrsHG0k6P-pZwpKf2M3qRxA" className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-full transition-colors"><FaYoutube  size={16} /></a>
                <a href="https://t.me/kollamies" className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-full transition-colors"><FaTelegram  size={16} /></a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="mb-8">
              <span className="text-emerald-600 font-bold tracking-widest text-sm uppercase">Latest Announcements</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">Recent Success & Updates</h2>
            </div>

            <div className="space-y-4">
              {updatesList.slice(0,3).map((card) => (
                <div 
                  key={card.id}
                  className="group bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-emerald-300 transition-all duration-300 flex items-center justify-between gap-6 block"
                >
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:flex w-12 h-12 bg-emerald-50 rounded-xl items-center justify-center flex-shrink-0 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                      <Users size={20} />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-slate-800 leading-snug group-hover:text-teal-800 transition-colors">
                      {card.title}
                    </h3>
                  </div>
                  {/* <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 flex-shrink-0 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors duration-300">
                    <FaArrowRight size={14} className="-translate-x-1 group-hover:translate-x-0 transition-transform duration-300" />
                  </div> */}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default OfficeAndSuccess;
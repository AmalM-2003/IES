import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const office_number =  import.meta.env.VITE_OFFICE_NUMBER;
const primary_number = import.meta.env.VITE_PRIMARY_NUMBER;
const email = import.meta.env.VITE_EMAIL;

const ContactInfo = () => {
  return (
    <div className="lg:col-span-2 flex flex-col gap-6">
      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-gray-100 flex items-start gap-6 group hover:-translate-y-1 transition-transform duration-300">
        <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
          <FaMapMarkerAlt size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Visit Us</h3>
          <p className="text-slate-600 leading-relaxed">
            IES Academy<br />
            Olayil Road, Thevally<br />
            Kollam, Kerala, 691009
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-gray-100 flex items-start gap-6 group hover:-translate-y-1 transition-transform duration-300">
        <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
          <FaPhoneAlt size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Call Us</h3>
          <p className="text-slate-600 leading-relaxed mb-1 hover:text-emerald-600 font-medium transition-colors">
            Primary: +91 {primary_number}
          </p>
          <p className="text-slate-600 leading-relaxed hover:text-emerald-600 font-medium transition-colors">
            Office: {office_number}
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-gray-100 flex flex-col gap-6 group hover:-translate-y-1 transition-transform duration-300">
        <div className="flex items-start gap-6">
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
            <FaEnvelope size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}` }className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">
              {email}
            </a>
          </div>
        </div>
        <hr className="border-gray-100" />
        <div className="flex items-start gap-6">
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
            <FaClock size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Office Hours</h3>
            <p className="text-slate-600">Mon - Sat: 9:00 AM - 5:30 PM</p>
            <p className="text-slate-500 text-sm mt-1">Sunday: Closed </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactInfo;
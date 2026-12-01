import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronRight,
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
  FaApple,
  FaTelegram,
  FaGooglePlay
} from "react-icons/fa";

import logo from "../assets/images/logo.webp"

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Our Courses", path: "/courses" },
  { name: "Success Stories", path: "/success" },
  { name: "Admissions", path: "/admissions" },
  { name: "Contact Us", path: "/contact" },
];

const primary_number = import.meta.env.VITE_PRIMARY_NUMBER;
const email = import.meta.env.VITE_EMAIL

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-slate-400 pt-24 pb-12 border-t border-slate-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-teal-900/10 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/4"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
            <div className="h-12 sm:h-12 px-2.5 bg-gradient-to-br from-emerald-50 to-teal-50/80 rounded-[0.7rem] flex items-center justify-center border border-emerald-200/90 ring-2 ring-emerald-500/10 shadow-md shadow-emerald-500/15 group-hover:border-emerald-400 group-hover:shadow-emerald-500/25 group-hover:scale-105 transition-all duration-300">
                <img
                  src={logo}
                  alt="IES Academy Kollam Logo"
                  className="h-10 sm:h-10 w-auto object-contain -hue-rotate-30 saturate-125 mix-blend-multiply"
                />
              </div>
              <div>
                <div className="font-extrabold text-2xl text-white tracking-tight">
                 IES
                </div>
                <div className="text-xs text-emerald-400 font-bold tracking-widest uppercase">
                  Kollam
                </div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm pr-4">
              Empowering students to achieve their dreams through quality
              education, dedicated mentorship, and proven success strategies.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/ieskollamofficial/"
                className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-emerald-500 hover:border-emerald-400 text-slate-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://www.youtube.com/channel/UCrsHG0k6P-pZwpKf2M3qRxA"
                className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-emerald-500 hover:border-emerald-400 text-slate-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <FaYoutube size={14} />
              </a>
              <a
                href="https://www.instagram.com/ies.kollam/?hl=en"
                className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-emerald-500 hover:border-emerald-400 text-slate-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://t.me/kollamies"
                className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-emerald-500 hover:border-emerald-400 text-slate-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Telegram"
              >
                <FaTelegram size={14} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 hover:text-emerald-400 transition-colors"
                  >
                    <FaChevronRight
                      size={10}
                      className="text-slate-600 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all"
                    />
                    <span className="text-sm font-medium">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">
              Our App
            </h3>
            <p className="text-sm text-slate-400 mb-6.5 leading-relaxed">
              Take mock tests, practice PYQs, and attend recorded classes on the go with the IES Academy app.
            </p>
            <div className="flex flex-col gap-3">
              {/* <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-800/80 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/60 px-4 py-2.5 rounded-xl transition-all group"
              >
                <FaApple className="text-white text-2xl shrink-0 group-hover:text-emerald-400 transition-colors" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] text-slate-400 font-medium">
                    Download on the
                  </span>
                  <span className="block text-sm font-bold text-white">
                    App Store
                  </span>
                </div>
              </a> */}

              <Link
                to="https://play.google.com/store/apps/details?id=com.innoglide.ies_online_app&pcampaignid=web_share"
                className="flex items-center gap-3 bg-slate-800/80 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/60 px-4 py-2.5 rounded-xl transition-all group"
              >
                <FaGooglePlay className="text-white text-xl shrink-0 group-hover:text-emerald-400 transition-colors" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] text-slate-400 font-medium">
                    Get it on
                  </span>
                  <span className="block text-sm font-bold text-white">
                    Google Play
                  </span>
                </div>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 text-emerald-400">
                  <FaMapMarkerAlt size={16} />
                </div>
                <span className="text-sm leading-relaxed mt-1 text-slate-300">
                  Olayil Road, Kollam, Kerala, India
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 text-emerald-400">
                  <FaPhoneAlt size={14} />
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {" "}
                  +91 {primary_number}{" "}
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 text-emerald-400">
                  <FaEnvelope size={14} />
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {email}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-slate-500">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} IES Academy Kollam. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy-policy"
              className="hover:text-emerald-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="hover:text-emerald-400 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

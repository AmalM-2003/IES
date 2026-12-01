import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/images/Logo.webp";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "About", path: "/about" },
    { name: "IES Stories", path: "/success" },
    { name: "Contact us", path: "/contact" },
    { name: "Admissions", path: "/admissions" },
    { name: "OnlineClasses", path: "/onlineclasses" },
    { name: "Blogs", path: "/blog" },
  ];

  return (
    <header
      className={`w-full sticky top-0 z-50 backdrop-blur-xl transition-all duration-500 relative overflow-hidden border-b ${
        isScrolled
          ? "bg-white/80 border-gray-100 shadow-[0_4px_30px_-4px_rgba(0,0,0,0.05)]"
          : "bg-emerald-50/60 border-emerald-100/50"
      }`}
    >
      <div
        className={`absolute top-0 left-1/4 w-72 h-32 bg-teal-800/30 rounded-full blur-[40px] -translate-y-1/2 pointer-events-none transition-opacity duration-700 ${
          isScrolled ? "opacity-0" : "opacity-100"
        }`}
      ></div>
      <div
        className={`absolute top-0 right-1/4 w-72 h-32 bg-emerald-700/30 rounded-full blur-[40px] -translate-y-1/2 pointer-events-none transition-opacity duration-700 ${
          isScrolled ? "opacity-0" : "opacity-100"
        }`}
      ></div>

      <div className="container mx-auto px-6 py-4 flex justify-between items-center relative z-10">
        <Link to="/" className="flex items-center cursor-pointer group">
          <div className="h-12 sm:h-12 px-2.5 bg-gradient-to-br from-emerald-50 to-teal-50/80 rounded-[0.7rem] flex items-center justify-center border border-emerald-200/90 ring-2 ring-emerald-500/10 shadow-md shadow-emerald-500/15 group-hover:border-emerald-400 group-hover:shadow-emerald-500/25 group-hover:scale-105 transition-all duration-300">
            <img
              src={logo}
              alt="IES Academy Kollam Logo"
              className="h-10 sm:h-10 w-auto object-contain -hue-rotate-30 saturate-125 mix-blend-multiply"
            />
          </div>
        </Link>

        <nav
          className={`hidden xl:flex items-center space-x-2 p-1.5 rounded-full border shadow-inner transition-colors duration-500 ${
            isScrolled
              ? "bg-slate-50/50 border-white/60"
              : "bg-white/40 border-white/80"
          }`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "bg-white/90 text-emerald-600 shadow-sm border border-white/80"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-white/50"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/admissions#apply-now")}
            className="hidden md:block bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-7 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-[0_8px_16px_-6px_rgba(16,185,129,0.4)] hover:shadow-[0_12px_20px_-6px_rgba(16,185,129,0.5)] hover:-translate-y-0.5"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className={`xl:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? "text-slate-600 hover:bg-slate-50"
                : "text-slate-700 hover:bg-white/50"
            }`}
          >
            {isMenuOpen ? (
              <X size={24} strokeWidth={2.5} />
            ) : (
              <Menu size={24} strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="xl:hidden relative z-10 px-6 pb-5 pt-2 border-t border-emerald-100/70 bg-white/90 backdrop-blur-md">
          <nav className="flex flex-col space-y-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-50 text-emerald-600 border border-emerald-200/70"
                      : "text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/50"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                navigate("/admissions#apply-now");
              }}
              className="md:hidden mt-2 w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 text-center"
            >
              Apply Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
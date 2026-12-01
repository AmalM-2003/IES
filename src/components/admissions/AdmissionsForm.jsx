import React, { useState } from "react";
import {
  FaPaperPlane,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarAlt,
  FaGraduationCap,
  FaBook,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTimes,
} from "react-icons/fa";

const web3key = import.meta.env.VITE_WEB3FORMS_KEY;

export default function AdmissionsForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    dob: "",
    qualification: "",
    course: "",
    address: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      access_key: web3key,
      subject: `New Admission: ${formData.fullName}`,
      from_name: "IES Academy Portal",
      Name: formData.fullName,
      Phone: formData.phone,
      Email: formData.email,
      DOB: formData.dob,
      Qualification: formData.qualification,
      Course: formData.course,
      Address: formData.address,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setShowPopup(true);

        setFormData({
          fullName: "",
          phone: "",
          email: "",
          dob: "",
          qualification: "",
          course: "",
          address: "",
        });
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    "w-full pl-12 pr-5 py-4 rounded-xl border border-white/60 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all duration-300 text-slate-800 placeholder-slate-400 font-medium shadow-sm shadow-slate-100/50";
  const iconBaseClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

  return (
    <section
      className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-50 via-teal-50/40 to-slate-100"
      id="apply-now"
    >
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-200/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-emerald-200/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-xl shadow-teal-900/5 border border-white relative overflow-hidden">
          <div className="text-center mb-12 relative z-10">
            <span className="inline-block bg-teal-600/10 text-teal-700 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full mb-4 border border-teal-200/50">
              Apply Online
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Admission Form
            </h2>
            <p className="text-slate-600 font-medium text-lg">
              Submit your details below, and our admission cell will contact you
              to complete enrollment.
            </p>
          </div>

          <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide"
                >
                  Full Name
                </label>
                <div className="relative">
                  <FaUser className={iconBaseClass} />
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className={inputBaseClass}
                    placeholder="As per certificates"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide"
                >
                  Phone Number
                </label>
                <div className="flex relative shadow-sm shadow-slate-100/50 rounded-xl">
                  <span className="inline-flex items-center justify-center px-4 rounded-l-xl border border-r-0 border-white/60 bg-white/70 text-slate-700 font-bold z-10 backdrop-blur-md">
                    +91
                  </span>
                  <div className="relative w-full">
                    <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      maxLength="10"
                      className={`${inputBaseClass} rounded-l-none pl-11 shadow-none`}
                      placeholder="00000 00000"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide"
                >
                  Email Address
                </label>
                <div className="relative">
                  <FaEnvelope className={iconBaseClass} />
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputBaseClass}
                    placeholder="applicant@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="dob"
                  className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide"
                >
                  Date of Birth
                </label>
                <div className="relative">
                  <FaCalendarAlt className={iconBaseClass} />
                  <input
                    type="date"
                    id="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                    className={inputBaseClass}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="qualification"
                  className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide"
                >
                  Highest Qualification
                </label>
                <div className="relative">
                  <FaGraduationCap className={iconBaseClass} />
                  <select
                    id="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    required
                    className={`${inputBaseClass} appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select Qualification...
                    </option>
                    <option value="Post Graduation">Post Graduation</option>
                    <option value="Graduation / Degree">
                      Graduation / Degree
                    </option>
                    <option value="Diploma">Diploma</option>
                    <option value="Plus Two (+2)">Plus Two (+2)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="course"
                  className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide"
                >
                  Course Interested In
                </label>
                <div className="relative">
                  <FaBook className={iconBaseClass} />
                  <select
                    id="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                    className={`${inputBaseClass} appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select a Course...
                    </option>
                    <option value="Bank PO & Clerk">Bank PO & Clerk</option>
                    <option value="SSC">SSC </option>
                    <option value="Railway Recruitment">
                      Railway Recruitment
                    </option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="address"
                className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide"
              >
                Full Address
              </label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-4 top-5 text-slate-400" />
                <textarea
                  id="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className={`${inputBaseClass} pl-12 resize-none`}
                  placeholder="House Name/Number, Street, City, District, PIN"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-teal-900 hover:bg-teal-800 disabled:bg-teal-900/70 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_8px_20px_-6px_rgba(19,78,74,0.4)] hover:shadow-[0_12px_24px_-6px_rgba(19,78,74,0.5)] hover:-translate-y-0.5 flex items-center justify-center gap-3 group mt-8"
            >
              <span>
                {isSubmitting
                  ? "Submitting Application..."
                  : "Submit Application"}
              </span>
              {!isSubmitting && (
                <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              )}
            </button>
          </form>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full shadow-2xl relative text-center border border-slate-100 transform animate-[scale-up_0.3s_ease-out]">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors"
            >
              <FaTimes />
            </button>

            <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <FaCheckCircle size={40} />
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Application Sent!
            </h3>
            <p className="text-slate-600 font-medium leading-relaxed mb-8">
              Your details have been successfully submitted. Our admission cell
              will contact you within{" "}
              <span className="font-bold text-slate-800">24 hours</span>.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}



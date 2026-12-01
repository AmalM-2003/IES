
import React, { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const messageBody = [
      'New Website Inquiry',
      `Name: ${formData.name}`,
      `Phone: +91 ${formData.phone}`,
      `Email: ${formData.email}`,
      `Subject: ${formData.subject}`,
      `Message: ${formData.message}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageBody)}`;
    window.location.href = whatsappUrl;
  };

  return (
    <div className="lg:col-span-3">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-gray-100 h-full">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Send a Message</h2>
        <p className="text-slate-500 mb-8 font-medium">Fill out the form below and our team will get back to you within 24 hours.</p>
      
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input 
                type="text" 
                id="name" 
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
              <input 
                type="tel" 
                id="phone" 
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
            <input 
              type="email" 
              id="email" 
              value={formData.email}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
            <select 
              id="subject" 
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 text-slate-700 appearance-none cursor-pointer"
            >
              <option value="">Select an inquiry type...</option>
              <option value="Admission Details">Admission Details</option>
              <option value="Fee Structure">Fee Structure</option>
              <option value="Upcoming Batches">Upcoming Batches</option>
              <option value="Other Inquiry">Other Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
            <textarea 
              id="message" 
              rows="4" 
              value={formData.message}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 resize-none"
              placeholder="How can we help you?"
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full bg-teal-900 hover:bg-teal-800 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 group"
          >
            <span>Send Message via WhatsApp</span>
            <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
import React from 'react';

export default function ContactMap() {
  return (
    <section className="container mx-auto px-4 mt-16">
      <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-xl border-4 border-white h-100 bg-slate-200 relative group">
        
       
        <iframe 
         src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.856617386712!2d76.57891237488258!3d8.892919991163142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fc4e5c7d7f8b%3A0xd515014e0d3c9c1f!2sIES%20Kollam!5e0!3m2!1sen!2sin!4v1794625197659!5m2!1sen!2sin"
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="IES Academy Location"
          className="w-full h-full object-cover"
        ></iframe>

      </div>
    </section>
  );
}





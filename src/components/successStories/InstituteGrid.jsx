import React from 'react';

const InstituteGrid = ({ images, onImageClick }) => {
  return (
    <div className="max-w-9xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-5 mb-25">
      {images.map((img) => (
        <div 
          key={img.id}
          onClick={() => onImageClick(img.src)}
         className="h-72 rounded-xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-200 cursor-pointer group/inst relative"
        >
          <img 
            src={img.src} 
            alt={img.alt} 
            className="w-full h-full object-cover  group-hover/inst:scale-101 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-teal-900/0 group-hover/inst:bg-teal-900/10 transition-colors duration-300"></div>
        </div>
      ))}
    </div>
  );
}

export default InstituteGrid;
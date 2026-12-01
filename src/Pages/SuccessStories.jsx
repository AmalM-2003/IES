import React, { useEffect } from 'react';
import SuccessHeader from '../components/successStories/SuccessHeader';
import InstituteGallery from '../components/successStories/InstituteGallery';
import TestimonialGrid from '../components/successStories/TestimonialGrid';
import SuccessVideos from '../components/successStories/SuccessVideos';

const  SuccessStories = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <SuccessHeader />
      <InstituteGallery />  
      <SuccessVideos />
      <TestimonialGrid />
    </div>
  );
}

export default SuccessStories;
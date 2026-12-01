import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import BottomCTA from '../components/onlineClasses/BottomCTA'
import OnlineExamCard from '../components/onlineClasses/OnlineExamCard'
import OnlineFAQ from '../components/onlineClasses/OnlineFAQ'
import OnlineFeatures from '../components/onlineClasses/OnlineFeatures'
import OnlineHero from '../components/onlineClasses/OnlineHero'
import OnlineStats from '../components/onlineClasses/OnlineStats'
import OnlineWorking from '../components/onlineClasses/OnlineWorking'
import VideoGallery from '../components/onlineClasses/VideoGallery'

export default function OnlineClasses() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);




  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <OnlineHero />
      <OnlineStats />
      <VideoGallery />
      <OnlineFeatures />
      <OnlineExamCard />
      <OnlineWorking />
      <OnlineFAQ />
      <BottomCTA />
    </div>
  );
}
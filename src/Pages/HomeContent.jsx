
import {React,useEffect} from 'react';
import Ticker from '../components/home/Ticker';
import Hero from '../components/home/Hero';
import Welcome from '../components/home/Welcome';
import Updates from '../components/home/Updates';
import Features from '../components/home/Features';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Admissions from '../components/home/Admissions';
import ExploreCourses from '../components/home/ExploreCourses';

const  Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (
    <div className="w-full bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <Ticker />
      <Hero />
      <Welcome />
      <Updates />
      <ExploreCourses />
      <Features />
      <WhyChooseUs />
      <Admissions />
    </div>
  );
}

export default Home;
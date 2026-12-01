
import {React,useEffect} from 'react';
import AboutHero from '../components/about/AboutHero';
import WhoWeAre from '../components/about/WhoWeAre';
import Stats from '../components/about/Stats';
import Leadership from '../components/about/Leadership';
import OfficeAndSuccess from '../components/about/OfficeAndSuccess';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (
    <div className="w-full bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <AboutHero />
      <WhoWeAre />
      <Stats />
      <Leadership />
      <OfficeAndSuccess />
    </div>
  );
}

export default About;
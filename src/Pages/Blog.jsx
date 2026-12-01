import {React,useEffect} from 'react';

import BlogJumpNav from '../components/blogs/BlogJumpNav';
import ExamOverview from '../components/blogs/ExamOverview';
import BankRailwaySection from '../components/blogs/BankRailwaySection';
import SscExamSection from '../components/blogs/SscExamSection';
import SubjectStrategySection from '../components/blogs/SubjectStrategySection';
import StudyRoadmapSection from '../components/blogs/StudyRoadmapSection';
import BlogFaqSection from '../components/blogs/BlogFaqSection';
import BlogHero from '../components/blogs/BlogHero';



const Blog = () =>{
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);

  return (
      <div className="text-slate-600 leading-relaxed">
        <BlogHero />
        <BlogJumpNav />
        <ExamOverview />
        <BankRailwaySection />
        <SscExamSection />
        <SubjectStrategySection />
        <StudyRoadmapSection />
        <BlogFaqSection />
    </div>
  );
}

export default Blog;
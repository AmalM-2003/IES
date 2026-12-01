import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { courseDetails } from "../data/courseDetails";
import CourseTabs from "../components/courses/CoursesTab";
import CourseHero from "../components/courses/CourseHero";
import CourseOverview from "../components/courses/CoursesOverview";
import CourseExams from "../components/courses/CourseExam";
import CourseSyllabus from "../components/courses/CourseSyllabus";
import CourseFeatures from "../components/courses/CourseFeatures";

export default function Courses() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { categoryId } = useParams();
  const [activeTab, setActiveTab] = useState(
    categoryId && courseDetails[categoryId] ? categoryId : "bank",
  );

  useEffect(() => {
    if (categoryId && courseDetails[categoryId]) {
      setActiveTab(categoryId);
    }
  }, [categoryId]);

  const data = courseDetails[activeTab];

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-700">
      <CourseTabs activeTab={activeTab} onSelectTab={setActiveTab} />

      <div key={activeTab} className="animate-[fadeIn_0.35s_ease-out]">
       <CourseHero
        badge={data.badge} 
        title={data.title} 
       />
        <CourseOverview
          shortName={data.shortName}
          overview={data.overview}
          batchInfo={data.batchInfo}
        />
        <CourseExams exams={data.exams} />
        <CourseSyllabus syllabus={data.syllabus} />
        <CourseFeatures
          shortName={data.shortName}
          classFeatures={data.classFeatures}
        />
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

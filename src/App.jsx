import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";

import HomeContent from "./Pages/HomeContent";
import AboutUs from "./Pages/AboutUs";
import SuccessStories from './Pages/SuccessStories';
import Contact from './Pages/Contact';
import Admission from './Pages/Admissions';
import OnlineClasses from './Pages/OnlineClasses';
import Courses from './Pages/Courses';
import Blog from './Pages/Blog';
import PrivacyPolicy from './Pages/PrivacyPolicyPage';
import TermsAndConditions from './Pages/TermsAndConditions';

import CareerPopup from "./components/CarrerPopup";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
        <Header />
        <main>
          <Routes>
            <Route path = "/" element = {<HomeContent />} />
            <Route path = "/about" element = {<AboutUs />} />
            <Route path = "/success" element = {<SuccessStories />} />
            <Route path = "/contact" element = {<Contact/>} />
            <Route path = "/admissions" element = {<Admission />} />
            <Route path = '/onlineclasses' element = {<OnlineClasses />} />
            <Route path="/courses" element={<Courses />} />
            <Route path = "/blog" element = {<Blog />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsAndConditions />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <CareerPopup />
    </Router>
  );
}

export default App;

import React, { useEffect } from 'react';
import PrivacyHeader from '../components/privacyPolicy/PrivacyHeader';
import PrivacySection from '../components/privacyPolicy/PrivacySection';
import InfoCollectionCards from '../components/privacyPolicy/InfoCollectionCards';
import PrivacyContact from '../components/privacyPolicy/PrivacyContact';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <PrivacyHeader effectiveDate="November 2026" />

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 sm:p-10 space-y-8 text-slate-700 leading-relaxed">
          <PrivacySection
            number={1}
            title="Information We Collect"
            intro="We may collect the following types of information:"
          >
            <InfoCollectionCards />
          </PrivacySection>

          <hr className="border-slate-100" />

          <PrivacySection
            number={2}
            title="How We Use Your Information"
            intro="We use the collected information to:"
            items={[
              'Provide course and coaching-related services',
              'Respond to inquiries and support requests',
              'Send updates regarding admissions, classes, exams, and notifications',
              'Improve website performance and user experience',
              'Maintain internal records and analytics',
              'Communicate promotional or educational information',
            ]}
          />

          <hr className="border-slate-100" />

          <PrivacySection
            number={3}
            title="Cookies"
            intro="Our website may use cookies to enhance user experience and analyze website traffic. Users can choose to disable cookies through their browser settings."
          />

          <hr className="border-slate-100" />

          <PrivacySection
            number={4}
            title="Information Sharing"
            items={[
              'When required by law',
              'To comply with legal obligations',
              'With trusted service providers assisting in website operations, under confidentiality agreements',
            ]}
          >
            <p className="text-sm sm:text-base font-medium text-slate-800 mb-2 -mt-1">
              We do not sell, trade, or rent users’ personal information to third parties.
            </p>
            <p className="text-sm sm:text-base mb-2">We may share information only:</p>
          </PrivacySection>

          <hr className="border-slate-100" />

          <PrivacySection
            number={5}
            title="Data Security"
            intro="We implement appropriate security measures to protect your personal information from unauthorized access, disclosure, alteration, or misuse. However, no method of online transmission or electronic storage is 100% secure."
          />

          <hr className="border-slate-100" />

          <PrivacySection
            number={6}
            title="Third-Party Links"
            intro="Our website may contain links to external websites. We are not responsible for the privacy practices or content of third-party websites."
          />

          <hr className="border-slate-100" />

          <PrivacySection
            number={7}
            title="Children’s Privacy"
            intro="Our services are intended for students and educational purposes. We do not knowingly collect sensitive information from children without appropriate consent."
          />

          <hr className="border-slate-100" />

          <PrivacySection
            number={8}
            title="Your Consent"
            intro="By using our website, you consent to this Privacy Policy and agree to its terms."
          />

          <hr className="border-slate-100" />

          <PrivacySection
            number={9}
            title="Changes to This Policy"
            intro="We reserve the right to update or modify this Privacy Policy at any time without prior notice. Changes will be posted on this page with the updated effective date."
          />

          <PrivacyContact />
        </div>
      </div>
    </div>
  );
}
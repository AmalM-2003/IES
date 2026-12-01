import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import TermsHeader from '../components/termsandconditions/TermsHeader';
import TermsSection from '../components/termsandconditions/TermsSection';
import RefundPolicyBox from '../components/termsandconditions/RefundPolicyBox';
import TermsContact from '../components/termsandconditions/TermsContact';

export default function TermsAndConditions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <TermsHeader lastUpdated="November 2026" />

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 sm:p-10 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          <TermsSection
            number={1}
            title="Services"
            intro="IES Kollam provides coaching, training, study material, test series, and related educational services for banking and other competitive exams. Course details, duration, fees, and schedules are listed on the website and may change without prior notice."
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={2}
            title="User Account & Registration"
            items={[
              {
                label: 'Eligibility',
                text: 'You must be 16+ years or have parental consent to register.',
              },
              {
                label: 'Accuracy',
                text: 'You agree to provide true, current, and complete info during registration.',
              },
              {
                label: 'Security',
                text: (
                  <>
                    You are responsible for maintaining confidentiality of your login credentials. Notify us immediately at{' '}
                    <a
                      href="mailto:ieskollam@gmail.com"
                      className="text-emerald-600 font-semibold hover:underline"
                    >
                      ieskollam@gmail.com
                    </a>{' '}
                    of any unauthorized use.
                  </>
                ),
              },
            ]}
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={3}
            title="Fees, Payment & Refunds"
            items={[
              {
                label: 'Fees',
                text: 'All fees are listed in INR and inclusive of applicable taxes unless stated otherwise.',
              },
              {
                label: 'Payment',
                text: 'Fees must be paid in full before course access. We use third-party payment gateways. IES Kollam is not liable for gateway failures.',
              },
            ]}
          >
            <RefundPolicyBox />
          </TermsSection>

          <hr className="border-slate-100" />

          <TermsSection
            number={4}
            title="Intellectual Property"
            intro="All study material, videos, PDFs, mock tests, website content, logos, and trademarks are the exclusive property of IES Kollam. You may not copy, distribute, record, sell, or share any content without written permission. Violation will lead to account termination and legal action."
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={5}
            title="User Conduct"
            intro="You agree not to:"
            items={[
              'Share your account or course access with others.',
              'Use the platform for any illegal or unauthorized purpose.',
              'Upload malware, spam, or attempt to disrupt website functionality.',
              'Record or redistribute classroom sessions or online lectures.',
            ]}
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={6}
            title="Class Schedules & Changes"
            intro="We reserve the right to reschedule classes, change faculty, or modify course structure due to unforeseen circumstances. We will notify you via email/SMS. No compensation for missed classes, but backup/recording access may be provided."
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={7}
            title="Results Disclaimer"
            intro="IES Kollam does not guarantee selection, job placement, or specific exam results. Success depends on individual effort, exam conditions, and other factors beyond our control. Past results are not indicative of future performance."
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={8}
            title="Limitation of Liability"
            intro="To the fullest extent permitted by law, IES Kollam shall not be liable for any indirect, incidental, or consequential damages arising from use of our services. Our total liability shall not exceed the fees paid by you for the specific course."
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={9}
            title="Termination"
            intro="We may suspend or terminate your access immediately if you violate these terms, engage in fraud, or misuse study material. Fees will not be refunded in case of termination due to violation."
          />

          <hr className="border-slate-100" />

          <TermsSection number={10} title="Privacy">
            <p>
              Your use of the website is also governed by our{' '}
              <Link
                to="/privacy-policy"
                className="text-emerald-600 font-semibold hover:underline"
              >
                Privacy Policy
              </Link>
              . We collect and use personal data only to deliver services and improve user experience.
            </p>
          </TermsSection>

          <hr className="border-slate-100" />

          <TermsSection
            number={11}
            title="Third-Party Links"
            intro="The website may contain links to third-party sites. We are not responsible for their content or privacy practices."
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={12}
            title="Governing Law & Jurisdiction"
            intro="These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Kollam, Kerala."
          />

          <hr className="border-slate-100" />

          <TermsSection
            number={13}
            title="Changes to Terms"
            intro="We may update these Terms at any time. Continued use of the website after changes means you accept the revised Terms. Latest version will always be posted on this page."
          />

          <TermsContact />
        </div>
      </div>
    </div>
  );
}
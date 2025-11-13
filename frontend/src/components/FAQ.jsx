import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What is SaaSify and how does it work?',
      answer: 'SaaSify is an all-in-one business management platform that helps you streamline operations, boost productivity, and scale your business. It works by integrating all your essential tools into one unified dashboard, making it easy to manage everything from one place.'
    },
    {
      question: 'How much does SaaSify cost?',
      answer: 'We offer three pricing tiers: Starter at $29/month, Professional at $79/month, and Enterprise at $199/month. All plans include a 14-day free trial with no credit card required. You can upgrade, downgrade, or cancel anytime.'
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial on all plans. No credit card is required to start your trial. You\'ll have full access to all features during the trial period so you can experience the full power of SaaSify.'
    },
    {
      question: 'Can I change my plan later?',
      answer: 'Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any charges or credits based on your billing cycle.'
    },
    {
      question: 'What kind of support do you offer?',
      answer: 'We provide email support for all plans, phone support for Professional and Enterprise plans, and 24/7 dedicated support for Enterprise customers. Our average response time is under 2 hours, and we\'re committed to helping you succeed.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Security is our top priority. We use bank-level encryption, regular security audits, and comply with industry standards including SOC 2, GDPR, and HIPAA. Your data is backed up daily and stored in secure, redundant data centers.'
    },
    {
      question: 'Can I integrate SaaSify with other tools?',
      answer: 'Yes! SaaSify integrates with over 100+ popular tools including Slack, Google Workspace, Microsoft 365, Salesforce, and more. Enterprise plans also include custom integration support.'
    },
    {
      question: 'What happens if I cancel my subscription?',
      answer: 'You can cancel anytime with no penalties. Your account will remain active until the end of your billing period. You\'ll have 30 days to export your data after cancellation. We\'re sad to see you go, but we make it easy!'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Got questions? We've got answers. Can't find what you're looking for? Contact us!
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
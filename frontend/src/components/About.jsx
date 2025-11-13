import React from 'react';
import { CheckCircle } from 'lucide-react';

const About = () => {
  const benefits = [
    'Increase productivity by 10x',
    'Reduce operational costs by 40%',
    'Automate repetitive tasks',
    'Scale effortlessly as you grow',
    '24/7 customer support',
    'Regular updates and improvements'
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose SaaSify?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              SaaSify is more than just a software platform—it's your partner in growth. We've helped thousands of businesses streamline their operations, boost productivity, and achieve their goals.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to empower businesses of all sizes with enterprise-grade tools that are simple to use, affordable, and scalable. Whether you're a startup or an established enterprise, we have the perfect solution for you.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">500+</p>
              <p className="text-gray-600">Companies Trust Us</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">150+</p>
              <p className="text-gray-600">Countries Worldwide</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">$2M+</p>
              <p className="text-gray-600">Cost Savings</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">98%</p>
              <p className="text-gray-600">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
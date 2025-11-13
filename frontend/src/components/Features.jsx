import React from 'react';
import { Zap, Shield, BarChart3, Users, Cloud, Smartphone } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: 'Lightning Fast',
      description: 'Experience blazing-fast performance with our optimized infrastructure and cutting-edge technology.'
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and security protocols to keep your data safe and compliant.'
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
      title: 'Advanced Analytics',
      description: 'Get deep insights with powerful analytics and reporting tools to make data-driven decisions.'
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: 'Team Collaboration',
      description: 'Work seamlessly with your team with real-time collaboration and communication features.'
    },
    {
      icon: <Cloud className="w-8 h-8 text-blue-600" />,
      title: 'Cloud-Based',
      description: 'Access your data anywhere, anytime with our reliable cloud infrastructure.'
    },
    {
      icon: <Smartphone className="w-8 h-8 text-blue-600" />,
      title: 'Mobile Ready',
      description: 'Fully responsive design that works perfectly on all devices and screen sizes.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for Your Business
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to run your business efficiently, all in one place.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100 hover:border-blue-200"
            >
              <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      image: '👩‍💼',
      rating: 5,
      text: 'SaaSify has completely transformed how we operate. The automation features alone have saved us countless hours every week. Highly recommended!'
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager, InnovateCo',
      image: '👨‍💻',
      rating: 5,
      text: 'The best investment we\'ve made for our business. The analytics dashboard gives us insights we never had before. Game changer!'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, GrowthLabs',
      image: '👩‍🚀',
      rating: 5,
      text: 'Outstanding platform with exceptional customer support. The team is always there to help, and the product keeps getting better.'
    },
    {
      name: 'David Kim',
      role: 'CTO, DataFlow Systems',
      image: '👨‍🔬',
      rating: 5,
      text: 'Security and reliability are top-notch. We trust SaaSify with our most critical business operations. Worth every penny!'
    },
    {
      name: 'Lisa Anderson',
      role: 'Operations Director, ScaleUp',
      image: '👩‍💼',
      rating: 5,
      text: 'The ease of use is incredible. Our entire team was up and running in less than a day. No complicated training needed!'
    },
    {
      name: 'James Wilson',
      role: 'Marketing Lead, BrandBoost',
      image: '👨‍💼',
      rating: 5,
      text: 'The ROI has been phenomenal. We\'ve seen a 300% increase in efficiency since switching to SaaSify. Couldn\'t be happier!'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what real customers have to say about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-200" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
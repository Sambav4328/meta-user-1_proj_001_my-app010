import React from 'react';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Alex Thompson',
      role: 'CEO & Founder',
      image: '👨‍💼',
      bio: 'Visionary leader with 15+ years in SaaS',
      social: { linkedin: '#', twitter: '#', email: 'alex@saasify.com' }
    },
    {
      name: 'Sarah Martinez',
      role: 'CTO',
      image: '👩‍💻',
      bio: 'Tech expert passionate about innovation',
      social: { linkedin: '#', twitter: '#', email: 'sarah@saasify.com' }
    },
    {
      name: 'David Chen',
      role: 'Head of Product',
      image: '👨‍🔬',
      bio: 'Product strategist focused on user experience',
      social: { linkedin: '#', twitter: '#', email: 'david@saasify.com' }
    },
    {
      name: 'Emily Johnson',
      role: 'Head of Marketing',
      image: '👩‍🚀',
      bio: 'Marketing guru driving growth strategies',
      social: { linkedin: '#', twitter: '#', email: 'emily@saasify.com' }
    },
    {
      name: 'Michael Brown',
      role: 'Head of Sales',
      image: '👨‍💼',
      bio: 'Sales leader building lasting relationships',
      social: { linkedin: '#', twitter: '#', email: 'michael@saasify.com' }
    },
    {
      name: 'Lisa Wang',
      role: 'Head of Customer Success',
      image: '👩‍💼',
      bio: 'Customer advocate ensuring client satisfaction',
      social: { linkedin: '#', twitter: '#', email: 'lisa@saasify.com' }
    }
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Passionate professionals dedicated to your success
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-xl transition duration-300"
            >
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-5xl mx-auto mb-4">
                {member.image}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
              <p className="text-gray-600 mb-6">{member.bio}</p>
              <div className="flex justify-center gap-4">
                <a
                  href={member.social.linkedin}
                  className="text-gray-600 hover:text-blue-600 transition"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href={member.social.twitter}
                  className="text-gray-600 hover:text-blue-600 transition"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href={`mailto:${member.social.email}`}
                  className="text-gray-600 hover:text-blue-600 transition"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
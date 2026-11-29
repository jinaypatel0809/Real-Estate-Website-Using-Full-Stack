import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Phone } from 'lucide-react';

const agents = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Senior Agent',
    rating: '4.9',
    reviews: '200+',
    phone: '+91 98765 43210',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Priya Patel',
    role: 'Property Expert',
    rating: '4.8',
    reviews: '180+',
    phone: '+91 98765 43211',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'Amit Shah',
    role: 'Real Estate Agent',
    rating: '4.8',
    reviews: '150+',
    phone: '+91 98765 43212',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
  },
];

const ExpertAgents = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
              <span className="text-sm font-semibold text-gray-800">
                Meet Our Agents
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              Our Expert Agents
            </h2>
          </div>

          <Link
            to="/about"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D6A64F]/60 bg-white hover:bg-[#D6A64F] text-gray-900 hover:text-white text-sm font-semibold transition-all duration-200 shadow-xs"
          >
            <span>View All Agents</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3-Column Agent Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="group bg-[#F9FAFB] hover:bg-white rounded-3xl border border-gray-200/80 hover:border-[#D6A64F] p-6 flex items-center gap-5 shadow-[0_6px_24px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgb(0,0,0,0.08)] transition-all duration-300"
            >
              {/* Circular Avatar */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0 bg-gray-200">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Agent Details */}
              <div className="flex flex-col">
                <h3 className="text-lg font-extrabold text-gray-950 tracking-tight">
                  {agent.name}
                </h3>

                <p className="text-xs sm:text-sm font-medium text-gray-500 mt-0.5">
                  {agent.role}
                </p>

                {/* Star Rating & Review Count */}
                <div className="flex items-center gap-1.5 mt-2">
                  <Star className="w-4 h-4 text-[#E3B35C] fill-[#E3B35C] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-gray-900">
                    {agent.rating}
                  </span>
                  <span className="text-xs font-medium text-gray-500">
                    ({agent.reviews})
                  </span>
                </div>

                {/* Phone Link */}
                <a
                  href={`tel:${agent.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-800 hover:text-[#D6A64F] transition-colors mt-3"
                >
                  <Phone className="w-3.5 h-3.5 text-gray-950 fill-gray-950 shrink-0" />
                  <span>{agent.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExpertAgents;
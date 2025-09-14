import React from 'react';
import { User, FileText, Brain, Send, Building, MessageSquare } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <User size={24} />,
      title: "Smart Profile Builder",
      description: "Create comprehensive profiles with skills, academics, and projects to showcase your potential.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <FileText size={24} />,
      title: "Resume Builder",
      description: "Built-in resume creator with PDF download. Professional templates optimized for internships.",
      color: "from-indigo-500 to-purple-600"
    },
    {
      icon: <Brain size={24} />,
      title: "AI Recommendations",
      description: "Color-coded matching system finds perfect internships based on your skills and interests.",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: <Send size={24} />,
      title: "One-Click Apply",
      description: "Streamlined application process with automated forwarding to companies and NGOs.",
      color: "from-pink-500 to-red-600"
    },
    {
      icon: <Building size={24} />,
      title: "Company Portal",
      description: "Dedicated platform for companies and NGOs to review applications and find talent.",
      color: "from-red-500 to-orange-600"
    },
    {
      icon: <MessageSquare size={24} />,
      title: "Feedback System",
      description: "Continuous improvement through feedback from students and employers.",
      color: "from-orange-500 to-yellow-600"
    }
  ];

  return (
    <section id="features" className="py-24 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-gray-800">
            Complete Internship <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Ecosystem</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From profile creation to successful placement - everything you need in one intelligent platform
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
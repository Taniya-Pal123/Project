import React, { useState, useEffect } from 'react';
import { Brain, MapPin, Calendar, Building, ExternalLink, Filter, Sparkles } from 'lucide-react';

interface RecommendationsProps {
  user: any;
}

const Recommendations: React.FC<RecommendationsProps> = ({ user }) => {
  const [filter, setFilter] = useState('all');
  const [internships, setInternships] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // AI-based recommendation algorithm
  const generateRecommendations = () => {
    const allInternships = [
      {
        id: 1,
        title: 'Frontend Developer Intern',
        company: 'TechCorp India',
        location: 'Bangalore',
        duration: '3 months',
        skills: ['React', 'JavaScript', 'CSS', 'HTML', 'TypeScript'],
        description: 'Work on modern web applications using React and TypeScript. Build responsive UIs and collaborate with design teams.',
        stipend: '₹25,000/month',
        requirements: ['React', 'JavaScript', 'CSS'],
        type: 'technology'
      },
      {
        id: 2,
        title: 'Data Science Intern',
        company: 'Analytics Pro',
        location: 'Mumbai',
        duration: '6 months',
        skills: ['Python', 'Machine Learning', 'SQL', 'Pandas', 'NumPy'],
        description: 'Analyze large datasets and build predictive models using Python and ML libraries.',
        stipend: '₹30,000/month',
        requirements: ['Python', 'Machine Learning', 'SQL'],
        type: 'data'
      },
      {
        id: 3,
        title: 'Digital Marketing Intern',
        company: 'Growth Labs',
        location: 'Delhi',
        duration: '4 months',
        skills: ['Social Media', 'Content Writing', 'SEO', 'Google Analytics'],
        description: 'Manage social media campaigns and content strategy for growing brands.',
        stipend: '₹15,000/month',
        requirements: ['Social Media', 'Content Writing', 'SEO'],
        type: 'marketing'
      },
      {
        id: 4,
        title: 'Mobile App Developer',
        company: 'App Innovators',
        location: 'Hyderabad',
        duration: '3 months',
        skills: ['React Native', 'JavaScript', 'Firebase', 'Android', 'iOS'],
        description: 'Develop cross-platform mobile applications using React Native.',
        stipend: '₹28,000/month',
        requirements: ['React Native', 'JavaScript', 'Firebase'],
        type: 'technology'
      },
      {
        id: 5,
        title: 'UX Design Intern',
        company: 'Design Studio',
        location: 'Pune',
        duration: '4 months',
        skills: ['Figma', 'User Research', 'Prototyping', 'Adobe XD'],
        description: 'Create user-centered designs for web and mobile applications.',
        stipend: '₹20,000/month',
        requirements: ['Figma', 'User Research', 'Prototyping'],
        type: 'design'
      },
      {
        id: 6,
        title: 'Backend Developer Intern',
        company: 'ServerTech Solutions',
        location: 'Chennai',
        duration: '5 months',
        skills: ['Node.js', 'Express', 'MongoDB', 'API Development'],
        description: 'Build scalable backend systems and RESTful APIs.',
        stipend: '₹26,000/month',
        requirements: ['Node.js', 'Express', 'MongoDB'],
        type: 'technology'
      },
      {
        id: 7,
        title: 'Content Writing Intern',
        company: 'Media House',
        location: 'Kolkata',
        duration: '3 months',
        skills: ['Content Writing', 'Copywriting', 'SEO Writing', 'Research'],
        description: 'Create engaging content for blogs, websites, and marketing materials.',
        stipend: '₹12,000/month',
        requirements: ['Content Writing', 'Copywriting'],
        type: 'content'
      },
      {
        id: 8,
        title: 'AI/ML Research Intern',
        company: 'AI Research Lab',
        location: 'Bangalore',
        duration: '6 months',
        skills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'Computer Vision'],
        description: 'Work on cutting-edge AI research projects and publish papers.',
        stipend: '₹35,000/month',
        requirements: ['Python', 'TensorFlow', 'Deep Learning'],
        type: 'research'
      }
    ];

    // Get user profile data from localStorage or props
    const userProfile = JSON.parse(localStorage.getItem('user_profile') || '{}');
    const userSkills = userProfile.skills ? userProfile.skills.toLowerCase().split(',').map((s: string) => s.trim()) : [];
    
    // AI-based matching algorithm
    const recommendationsWithScores = allInternships.map(internship => {
      let matchScore = 0;
      let matchedSkills = 0;
      
      // Skill matching (70% weight)
      internship.requirements.forEach(requirement => {
        const reqLower = requirement.toLowerCase();
        if (userSkills.some(skill => skill.includes(reqLower) || reqLower.includes(skill))) {
          matchedSkills++;
          matchScore += 70 / internship.requirements.length;
        }
      });
      
      // Additional factors (30% weight)
      // Academic performance bonus
      if (userProfile.academicMarks) {
        const marks = parseFloat(userProfile.academicMarks);
        if (marks > 8.5 || marks > 85) matchScore += 10;
        else if (marks > 7.5 || marks > 75) matchScore += 5;
      }
      
      // Project relevance bonus
      if (userProfile.projects && userProfile.projects.toLowerCase().includes(internship.type)) {
        matchScore += 10;
      }
      
      // LinkedIn profile bonus
      if (userProfile.linkedinUrl) {
        matchScore += 5;
      }
      
      // Bio relevance bonus
      if (userProfile.bio) {
        const bioLower = userProfile.bio.toLowerCase();
        if (internship.skills.some(skill => bioLower.includes(skill.toLowerCase()))) {
          matchScore += 5;
        }
      }
      
      // Cap at 100
      matchScore = Math.min(100, Math.round(matchScore));
      
      // Determine match level
      let matchLevel = 'low';
      if (matchScore >= 80) matchLevel = 'high';
      else if (matchScore >= 50) matchLevel = 'medium';
      
      return {
        ...internship,
        matchScore,
        matchLevel,
        matchedSkills
      };
    });

    // Sort by match score (highest first)
    return recommendationsWithScores.sort((a, b) => b.matchScore - a.matchScore);
  };

  useEffect(() => {
    setLoading(true);
    // Simulate AI processing time
    setTimeout(() => {
      const recommendations = generateRecommendations();
      setInternships(recommendations);
      setLoading(false);
    }, 1500);
  }, [user]);

  const getMatchColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getMatchBorder = (level: string) => {
    switch (level) {
      case 'high': return 'border-green-200 bg-green-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-red-200 bg-red-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const filteredInternships = filter === 'all' 
    ? internships 
    : internships.filter(internship => internship.matchLevel === filter);

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center h-96">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto animate-spin">
              <Sparkles size={32} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">AI is analyzing your profile...</h3>
            <p className="text-gray-600">Finding the perfect internship matches for you</p>
            <div className="w-64 h-2 bg-gray-200 rounded-full mx-auto">
              <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full animate-pulse w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <Brain size={24} className="mr-3 text-blue-600" />
            AI Recommendations
          </h2>
          <p className="text-gray-600 mt-1">Personalized internship matches based on your profile analysis</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter size={18} className="text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Matches</option>
              <option value="high">High Match (80-100%)</option>
              <option value="medium">Medium Match (50-79%)</option>
              <option value="low">Low Match (0-49%)</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* AI Analysis Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-blue-200">
        <div className="flex items-center space-x-3 mb-4">
          <Sparkles size={24} className="text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">AI Analysis Complete</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{internships.filter(i => i.matchLevel === 'high').length}</div>
            <div className="text-gray-600">High Matches</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{internships.filter(i => i.matchLevel === 'medium').length}</div>
            <div className="text-gray-600">Medium Matches</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{internships.filter(i => i.matchLevel === 'low').length}</div>
            <div className="text-gray-600">Low Matches</div>
          </div>
        </div>
      </div>
      
      {/* Match Legend */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">AI Matching System</h3>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span className="text-gray-700"><strong>Green:</strong> High Match (80-100%) - Perfect fit for your skills</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-700"><strong>Yellow:</strong> Medium Match (50-79%) - Good potential match</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span className="text-gray-700"><strong>Red:</strong> Low Match (0-49%) - Consider skill development</span>
          </div>
        </div>
      </div>
      
      {/* Internship Cards */}
      <div className="grid gap-6">
        {filteredInternships.map((internship) => (
          <div
            key={internship.id}
            className={`border-2 rounded-xl p-6 transition-all duration-300 hover:shadow-lg transform hover:scale-105 ${getMatchBorder(internship.matchLevel)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">{internship.title}</h3>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 ${getMatchColor(internship.matchLevel)} rounded-full animate-pulse`}></div>
                    <span className="text-sm font-medium text-gray-600">{internship.matchScore}% Match</span>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      AI Recommended
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Building size={16} />
                    <span>{internship.company}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin size={16} />
                    <span>{internship.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>{internship.duration}</span>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4">{internship.description}</p>
                
                {/* Skills matching visualization */}
                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Required Skills:</div>
                  <div className="flex flex-wrap gap-2">
                    {internship.requirements.map((skill: string) => {
                      const userProfile = JSON.parse(localStorage.getItem('user_profile') || '{}');
                      const userSkills = userProfile.skills ? userProfile.skills.toLowerCase().split(',').map((s: string) => s.trim()) : [];
                      const isMatched = userSkills.some(userSkill => 
                        userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill)
                      );
                      
                      return (
                        <span
                          key={skill}
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            isMatched 
                              ? 'bg-green-100 text-green-800 border border-green-300' 
                              : 'bg-gray-100 text-gray-600 border border-gray-300'
                          }`}
                        >
                          {skill} {isMatched && '✓'}
                        </span>
                      );
                    })}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-right">
                    <div className="text-lg font-semibold text-green-600">{internship.stipend}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
              <button 
                onClick={() => {
                  // Add to applications
                  const applications = JSON.parse(localStorage.getItem('user_applications') || '[]');
                  const newApplication = {
                    id: Date.now(),
                    internshipTitle: internship.title,
                    company: internship.company,
                    appliedDate: new Date().toISOString().split('T')[0],
                    status: 'pending',
                    stipend: internship.stipend
                  };
                  applications.push(newApplication);
                  localStorage.setItem('user_applications', JSON.stringify(applications));
                  alert('Application submitted successfully!');
                }}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-medium"
              >
                Apply Now
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition-colors flex items-center space-x-2">
                <ExternalLink size={16} />
                <span>View Details</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredInternships.length === 0 && (
        <div className="text-center py-12">
          <Brain size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No matches found</h3>
          <p className="text-gray-500">Try adjusting your filter or complete your profile for better recommendations.</p>
        </div>
      )}
    </div>
  );
};

export default Recommendations;
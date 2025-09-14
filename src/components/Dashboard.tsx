import React, { useState } from 'react';
import { User, FileText, Brain, Send, Building, MessageSquare, Settings, Bell } from 'lucide-react';
import ProfileBuilder from './ProfileBuilder';
import ResumeBuilder from './ResumeBuilder';
import Recommendations from './Recommendations';
import Applications from './Applications';

interface DashboardProps {
  user: any;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'resume', label: 'Resume Builder', icon: <FileText size={18} /> },
    { id: 'recommendations', label: 'Recommendations', icon: <Brain size={18} /> },
    { id: 'applications', label: 'Applications', icon: <Send size={18} /> },
    { id: 'companies', label: 'Companies', icon: <Building size={18} /> },
    { id: 'feedback', label: 'Feedback', icon: <MessageSquare size={18} /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 mb-8 shadow-lg border border-white/50">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Welcome back, {user.name}!
              </h1>
              <p className="text-gray-600 mt-1">
                {user.type === 'student' ? 'Find your perfect internship' : 'Discover great talent'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell size={20} />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-2 mb-8 shadow-md border border-white/50">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Content Area */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 min-h-[600px]">
          {activeTab === 'profile' && <ProfileBuilder user={user} />}
          {activeTab === 'resume' && <ResumeBuilder user={user} />}
          {activeTab === 'recommendations' && <Recommendations user={user} />}
          {activeTab === 'applications' && <Applications user={user} />}
          {activeTab === 'companies' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Company Portal</h2>
              <div className="text-gray-600">Company features coming soon...</div>
            </div>
          )}
          {activeTab === 'feedback' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Feedback System</h2>
              <div className="text-gray-600">Feedback system coming soon...</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
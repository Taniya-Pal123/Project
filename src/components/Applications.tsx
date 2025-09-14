import React, { useState } from 'react';
import { Send, Clock, CheckCircle, XCircle, FileText, Calendar } from 'lucide-react';

interface ApplicationsProps {
  user: any;
}

const Applications: React.FC<ApplicationsProps> = ({ user }) => {
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    // Load applications from localStorage
    const savedApplications = JSON.parse(localStorage.getItem('user_applications') || '[]');
    setApplications(savedApplications);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock size={20} className="text-yellow-500" />;
      case 'accepted':
        return <CheckCircle size={20} className="text-green-500" />;
      case 'rejected':
        return <XCircle size={20} className="text-red-500" />;
      default:
        return <Clock size={20} className="text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <Send size={24} className="mr-3 text-blue-600" />
            My Applications
          </h2>
          <p className="text-gray-600 mt-1">Track your internship applications and their status</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{applications.length}</span> applications submitted
          </div>
        </div>
      </div>
      
      {/* Application Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-yellow-800">Pending</h3>
              <p className="text-2xl font-bold text-yellow-600">
                {applications.filter(app => app.status === 'pending').length}
              </p>
            </div>
            <Clock size={32} className="text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-green-800">Accepted</h3>
              <p className="text-2xl font-bold text-green-600">
                {applications.filter(app => app.status === 'accepted').length}
              </p>
            </div>
            <CheckCircle size={32} className="text-green-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-red-800">Rejected</h3>
              <p className="text-2xl font-bold text-red-600">
                {applications.filter(app => app.status === 'rejected').length}
              </p>
            </div>
            <XCircle size={32} className="text-red-500" />
          </div>
        </div>
      </div>
      
      {/* Application List */}
      <div className="space-y-6">
        {applications.map((application) => (
          <div
            key={application.id}
            className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {application.internshipTitle}
                  </h3>
                  <div className={`px-3 py-1 rounded-full border font-medium text-sm flex items-center space-x-2 ${getStatusColor(application.status)}`}>
                    {getStatusIcon(application.status)}
                    <span className="capitalize">{application.status}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <span className="font-medium">{application.company}</span>
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>Applied on {new Date(application.appliedDate).toLocaleDateString()}</span>
                  </div>
                  <span className="text-green-600 font-semibold">{application.stipend}</span>
                </div>
                
                {application.status === 'accepted' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <p className="text-green-800 font-medium">🎉 Congratulations! Your application has been accepted.</p>
                    <p className="text-green-700 text-sm mt-1">The company will contact you soon with next steps.</p>
                  </div>
                )}
                
                {application.status === 'rejected' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <p className="text-red-800 font-medium">Application not selected this time.</p>
                    <p className="text-red-700 text-sm mt-1">Keep applying! There are many more opportunities.</p>
                  </div>
                )}
                
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-2 px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
                    <FileText size={16} />
                    <span>View Application</span>
                  </button>
                  
                  {application.status === 'accepted' && (
                    <button className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 font-medium">
                      Accept Offer
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {applications.length === 0 && (
        <div className="text-center py-12">
          <Send size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No applications yet</h3>
          <p className="text-gray-500">Start applying to internships to see them here.</p>
          <button className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-medium">
            Browse Internships
          </button>
        </div>
      )}
    </div>
  );
};

export default Applications;
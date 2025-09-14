import React, { useState, useRef } from 'react';
import { Download, Eye, Edit, FileText, Save } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ResumeBuilderProps {
  user: any;
}

const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ user }) => {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [resumeData, setResumeData] = useState({
    template: 'modern',
    personalInfo: {
      name: user.name || '',
      email: user.email || '',
      phone: '',
      location: '',
      linkedin: ''
    },
    objective: '',
    education: [{
      degree: '',
      institution: '',
      year: '',
      grade: ''
    }],
    skills: [],
    projects: [{
      title: '',
      description: '',
      technologies: '',
      duration: ''
    }],
    experience: [{
      position: '',
      company: '',
      duration: '',
      description: ''
    }]
  });

  const handleInputChange = (section: string, field: string, value: string, index?: number) => {
    setResumeData(prev => {
      const newData = { ...prev };
      if (index !== undefined) {
        (newData as any)[section][index][field] = value;
      } else if (section === 'personalInfo') {
        (newData.personalInfo as any)[field] = value;
      } else {
        (newData as any)[field] = value;
      }
      return newData;
    });
  };

  const addSection = (section: string) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...(prev as any)[section], section === 'education' 
        ? { degree: '', institution: '', year: '', grade: '' }
        : section === 'projects'
        ? { title: '', description: '', technologies: '', duration: '' }
        : { position: '', company: '', duration: '', description: '' }
      ]
    }));
  };

  const handleSkillsChange = (value: string) => {
    const skillsArray = value.split(',').map(skill => skill.trim()).filter(skill => skill);
    setResumeData(prev => ({ ...prev, skills: skillsArray }));
  };

  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return;

    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${resumeData.personalInfo.name || 'resume'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const templates = [
    { id: 'modern', name: 'Modern Professional', preview: 'bg-gradient-to-br from-blue-100 to-indigo-100' },
    { id: 'classic', name: 'Classic Formal', preview: 'bg-gradient-to-br from-gray-100 to-slate-100' },
    { id: 'creative', name: 'Creative Design', preview: 'bg-gradient-to-br from-purple-100 to-pink-100' }
  ];

  if (isPreview) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Resume Preview</h2>
            <p className="text-gray-600 mt-1">Preview your resume before downloading</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsPreview(false)}
              className="flex items-center space-x-2 px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Edit size={18} />
              <span>Edit</span>
            </button>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Download size={18} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          <div ref={resumeRef} className="bg-white p-8 min-h-[1000px]">
            {/* Modern Template */}
            {resumeData.template === 'modern' && (
              <div className="space-y-6">
                {/* Header */}
                <div className="text-center border-b-2 border-blue-600 pb-6">
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{resumeData.personalInfo.name}</h1>
                  <div className="flex justify-center space-x-4 text-gray-600">
                    <span>{resumeData.personalInfo.email}</span>
                    <span>{resumeData.personalInfo.phone}</span>
                    <span>{resumeData.personalInfo.location}</span>
                  </div>
                  {resumeData.personalInfo.linkedin && (
                    <div className="mt-2 text-blue-600">{resumeData.personalInfo.linkedin}</div>
                  )}
                </div>

                {/* Objective */}
                {resumeData.objective && (
                  <div>
                    <h2 className="text-xl font-bold text-blue-600 mb-3">OBJECTIVE</h2>
                    <p className="text-gray-700 leading-relaxed">{resumeData.objective}</p>
                  </div>
                )}

                {/* Education */}
                <div>
                  <h2 className="text-xl font-bold text-blue-600 mb-3">EDUCATION</h2>
                  {resumeData.education.map((edu, index) => (
                    <div key={index} className="mb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                          <p className="text-gray-600">{edu.institution}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-600">{edu.year}</p>
                          <p className="font-semibold text-gray-800">{edu.grade}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Skills */}
                {resumeData.skills.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold text-blue-600 mb-3">SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                      {resumeData.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                <div>
                  <h2 className="text-xl font-bold text-blue-600 mb-3">PROJECTS</h2>
                  {resumeData.projects.map((project, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800">{project.title}</h3>
                        <span className="text-gray-600 text-sm">{project.duration}</span>
                      </div>
                      <p className="text-gray-700 mb-2">{project.description}</p>
                      {project.technologies && (
                        <p className="text-sm text-gray-600"><strong>Technologies:</strong> {project.technologies}</p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Experience */}
                {resumeData.experience.some(exp => exp.position) && (
                  <div>
                    <h2 className="text-xl font-bold text-blue-600 mb-3">EXPERIENCE</h2>
                    {resumeData.experience.map((exp, index) => (
                      exp.position && (
                        <div key={index} className="mb-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                              <p className="text-gray-600">{exp.company}</p>
                            </div>
                            <span className="text-gray-600 text-sm">{exp.duration}</span>
                          </div>
                          <p className="text-gray-700">{exp.description}</p>
                        </div>
                      )
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Resume Builder</h2>
          <p className="text-gray-600 mt-1">Create professional resumes with our AI-powered builder</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsPreview(true)}
            className="flex items-center space-x-2 px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
          >
            <Eye size={18} />
            <span>Preview</span>
          </button>
          <button
            onClick={handleDownloadPDF}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Download size={18} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="space-y-6">
          {/* Personal Information */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={resumeData.personalInfo.name}
                onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Email"
                value={resumeData.personalInfo.email}
                onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={resumeData.personalInfo.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Location"
                value={resumeData.personalInfo.location}
                onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="url"
                placeholder="LinkedIn Profile"
                value={resumeData.personalInfo.linkedin}
                onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Objective */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Career Objective</h3>
            <textarea
              placeholder="Write your career objective..."
              value={resumeData.objective}
              onChange={(e) => handleInputChange('', 'objective', e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent h-24 resize-none"
            />
          </div>

          {/* Education */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Education</h3>
              <button
                onClick={() => addSection('education')}
                className="px-3 py-1 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors"
              >
                Add
              </button>
            </div>
            {resumeData.education.map((edu, index) => (
              <div key={index} className="space-y-3 mb-4 p-4 bg-white rounded-lg">
                <input
                  type="text"
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Institution"
                  value={edu.institution}
                  onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) => handleInputChange('education', 'year', e.target.value, index)}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Grade/CGPA"
                    value={edu.grade}
                    onChange={(e) => handleInputChange('education', 'grade', e.target.value, index)}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Skills</h3>
            <textarea
              placeholder="Enter skills separated by commas (e.g., JavaScript, React, Python)"
              value={resumeData.skills.join(', ')}
              onChange={(e) => handleSkillsChange(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent h-20 resize-none"
            />
          </div>
        </div>

        {/* Template Preview */}
        <div className="space-y-6">
          {/* Template Selection */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Choose Template</h3>
            <div className="space-y-3">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    resumeData.template === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setResumeData({...resumeData, template: template.id})}
                >
                  <div className={`h-24 ${template.preview} rounded-lg mb-3`}></div>
                  <div className="text-sm font-medium text-gray-800">{template.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
              <button
                onClick={() => addSection('projects')}
                className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
              >
                Add
              </button>
            </div>
            {resumeData.projects.map((project, index) => (
              <div key={index} className="space-y-3 mb-4 p-4 bg-white rounded-lg">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={project.title}
                  onChange={(e) => handleInputChange('projects', 'title', e.target.value, index)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <textarea
                  placeholder="Project Description"
                  value={project.description}
                  onChange={(e) => handleInputChange('projects', 'description', e.target.value, index)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent h-20 resize-none"
                />
                <input
                  type="text"
                  placeholder="Technologies Used"
                  value={project.technologies}
                  onChange={(e) => handleInputChange('projects', 'technologies', e.target.value, index)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Duration"
                  value={project.duration}
                  onChange={(e) => handleInputChange('projects', 'duration', e.target.value, index)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
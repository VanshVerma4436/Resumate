import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { 
  Sparkles, 
  FileText, 
  Download, 
  Copy, 
  RefreshCw,
  User,
  Briefcase,
  Plus,
  Trash2,
  Mail
} from 'lucide-react';
import { generateResume, generateCoverLetter, formatResume, formatCoverLetter } from '../utils/aiGenerator';
import { countries, jobTitles, companies, cities, degrees, institutions, skills } from '../utils/formData';
import SearchableDropdown from '../components/SearchableDropdown';
import SearchableSkills from '../components/SearchableSkills';

const Generator = () => {
  const [activeTab, setActiveTab] = useState('candidate');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResume, setGeneratedResume] = useState(null);
  const [generatedCoverLetter, setGeneratedCoverLetter] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const [candidateDetails, setCandidateDetails] = useState({
    fullName: '',
    contactInfo: {
      email: '',
      phone: '',
      location: '',
      country: '',
      linkedin: ''
    },
    careerObjective: '',
    education: [{
      degree: '',
      institution: '',
      year: '',
      gpa: '',
      relevantCourses: []
    }],
    workExperience: [{
      title: '',
      company: '',
      startDate: '',
      endDate: '',
      achievements: ['']
    }],
    skills: [''],
    certifications: [{
      name: '',
      issuer: '',
      year: '',
      expiryDate: ''
    }]
  });

  const [jobDetails, setJobDetails] = useState({
    jobTitle: '',
    companyName: '',
    jobDescription: ''
  });

  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  // Dummy data for template previews
  const dummyResumeData = {
    fullName: 'Rohit Verma',
    contactInfo: {
      email: 'rohit.verma@example.com',
      phone: '+91 8879410XXX',
      location: 'Mumbai, India',
      country: 'India',
      linkedin: 'linkedin.com/in/rohitverma'
    },
    summary: 'Results-driven Software Engineer with 3+ years of experience in JavaScript, React, Node.js. Proven track record of delivering measurable results and driving organizational success. Passionate about building scalable web applications and committed to excellence in every project.',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'AWS', 'Docker', 'Git', 'REST APIs', 'Agile', 'Team Leadership', 'Problem Solving'],
    experience: [{
      title: 'Senior Software Engineer',
      company: 'TechCorp Solutions',
      startDate: 'Jan 2023',
      endDate: 'Present',
      achievements: [
        'Led development of a real-time dashboard that improved user engagement by 35%',
        'Mentored 3 junior developers and reduced bug reports by 40%',
        'Optimized database queries resulting in 50% faster page load times'
      ]
    }],
    education: [{
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Indian Institute of Technology Roorkee',
      year: '2020',
      gpa: '9.8',
      relevantCourses: ['Data Structures', 'Algorithms', 'Web Development']
    }],
    certifications: [{
      name: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      year: '2022',
      expiryDate: '2025'
    }]
  };

  const handleGenerate = async () => {
    if (!candidateDetails.fullName || !candidateDetails.contactInfo.email) {
      toast.error('Please fill in your name and email');
      return;
    }
    if (!jobDetails.jobTitle || !jobDetails.companyName || !jobDetails.jobDescription) {
      toast.error('Please fill in all job details');
      return;
    }

    setIsGenerating(true);
    toast.loading('Generating your documents...');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const resume = generateResume(candidateDetails, jobDetails);
      const coverLetter = generateCoverLetter(candidateDetails, jobDetails);

      setGeneratedResume(resume);
      setGeneratedCoverLetter(coverLetter);
      setShowResults(true);

      toast.success('Documents generated successfully!');
    } catch (error) {
      toast.error('Error generating documents. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLoadSampleData = () => {
    setCandidateDetails({
      fullName: dummyResumeData.fullName,
      contactInfo: {
        ...dummyResumeData.contactInfo,
        country: 'India'
      },
      careerObjective: dummyResumeData.summary,
      education: dummyResumeData.education,
      workExperience: dummyResumeData.experience,
      skills: dummyResumeData.skills,
      certifications: dummyResumeData.certifications
    });

    setJobDetails({
      jobTitle: 'Software Engineer',
      companyName: 'Google',
      jobDescription: 'We are looking for a talented Software Engineer to join our team. The ideal candidate should have experience with JavaScript, React, Node.js, and cloud technologies. You will be responsible for developing scalable web applications, collaborating with cross-functional teams, and driving technical excellence.'
    });

    toast.success('Sample data loaded! You can now generate documents or modify the information.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            AI Resume & Cover Letter Generator
          </h1>
          <p className="text-xl text-gray-600">
            Fill in your details and job requirements to generate tailored documents
          </p>
        </div>

        {!showResults ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                             <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                 <button
                   onClick={() => setActiveTab('candidate')}
                   className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                     activeTab === 'candidate'
                       ? 'bg-white text-primary-600 shadow-sm'
                       : 'text-gray-600 hover:text-gray-900'
                   }`}
                 >
                   <User className="w-4 h-4 inline mr-2" />
                   Your Details
                 </button>
                 <button
                   onClick={() => setActiveTab('template')}
                   className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                     activeTab === 'template'
                       ? 'bg-white text-primary-600 shadow-sm'
                       : 'text-gray-600 hover:text-gray-900'
                   }`}
                 >
                   <FileText className="w-4 h-4 inline mr-2" />
                   Template
                 </button>
                 <button
                   onClick={() => setActiveTab('job')}
                   className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                     activeTab === 'job'
                       ? 'bg-white text-primary-600 shadow-sm'
                       : 'text-gray-600 hover:text-gray-900'
                   }`}
                 >
                   <Briefcase className="w-4 h-4 inline mr-2" />
                   Job Details
                 </button>
               </div>

              {activeTab === 'candidate' && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                                             <input
                         type="text"
                         value={candidateDetails.fullName}
                         onChange={(e) => setCandidateDetails(prev => ({
                           ...prev,
                           fullName: e.target.value
                         }))}
                         className="input-field"
                         placeholder="Rohit Verma"
                       />
                    </div>
                    
                                         <div className="grid md:grid-cols-2 gap-4">
                       <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">
                           Email *
                         </label>
                         <input
                           type="email"
                           value={candidateDetails.contactInfo.email}
                           onChange={(e) => setCandidateDetails(prev => ({
                             ...prev,
                             contactInfo: {
                               ...prev.contactInfo,
                               email: e.target.value
                             }
                           }))}
                           className="input-field"
                           placeholder="rohit.verma@example.com"
                         />
                       </div>
                       <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">
                           Phone Number
                         </label>
                         <input
                           type="tel"
                           value={candidateDetails.contactInfo.phone}
                           onChange={(e) => setCandidateDetails(prev => ({
                             ...prev,
                             contactInfo: {
                               ...prev.contactInfo,
                               phone: e.target.value
                             }
                           }))}
                           className="input-field"
                           placeholder="+91 8879410XXX"
                         />
                       </div>
                     </div>
                     
                                           <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            City
                          </label>
                          <SearchableDropdown
                            options={cities}
                            value={candidateDetails.contactInfo.location}
                            onChange={(value) => setCandidateDetails(prev => ({
                              ...prev,
                              contactInfo: {
                                ...prev.contactInfo,
                                location: value
                              }
                            }))}
                            placeholder="Select a city"
                            searchPlaceholder="Search cities..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Country
                          </label>
                          <SearchableDropdown
                            options={countries}
                            value={candidateDetails.contactInfo.country}
                            onChange={(value) => setCandidateDetails(prev => ({
                              ...prev,
                              contactInfo: {
                                ...prev.contactInfo,
                                country: value
                              }
                            }))}
                            placeholder="Select a country"
                            searchPlaceholder="Search countries..."
                          />
                        </div>
                       <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">
                           LinkedIn / Portfolio
                         </label>
                         <input
                           type="url"
                           value={candidateDetails.contactInfo.linkedin}
                           onChange={(e) => setCandidateDetails(prev => ({
                             ...prev,
                             contactInfo: {
                               ...prev.contactInfo,
                               linkedin: e.target.value
                             }
                           }))}
                           className="input-field"
                           placeholder="linkedin.com/in/rohitverma"
                         />
                       </div>
                     </div>
                     
                     <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">
                         Professional Summary / Objective *
                       </label>
                       <textarea
                         value={candidateDetails.careerObjective}
                         onChange={(e) => setCandidateDetails(prev => ({
                           ...prev,
                           careerObjective: e.target.value
                         }))}
                         className="input-field"
                         rows="3"
                         placeholder="Data science graduate skilled in Python, machine learning, and data visualization, seeking to apply analytical expertise to solve real-world business problems."
                       />
                     </div>
                     
                                           {/* Skills Section */}
                      <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Technical & Soft Skills *
                            </label>
                            <SearchableSkills
                              allSkills={skills}
                              selectedSkills={candidateDetails.skills.filter(skill => skill !== '')}
                              onSkillsChange={(newSkills) => setCandidateDetails(prev => ({
                                ...prev,
                                skills: newSkills
                              }))}
                              placeholder="Search and add skills..."
                              maxSkills={20}
                            />
                          </div>
                        </div>
                      </div>
                     
                     {/* Work Experience Section */}
                     <div className="card">
                       <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Experience</h3>
                       <div className="space-y-4">
                                                   <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Job Title
                            </label>
                            <SearchableDropdown
                              options={jobTitles}
                              value={candidateDetails.workExperience[0].title}
                              onChange={(value) => setCandidateDetails(prev => ({
                                ...prev,
                                workExperience: [{
                                  ...prev.workExperience[0],
                                  title: value
                                }]
                              }))}
                              placeholder="Select a job title"
                              searchPlaceholder="Search job titles..."
                            />
                          </div>
                         
                         <div className="grid md:grid-cols-2 gap-4">
                                                       <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Company
                              </label>
                              <SearchableDropdown
                                options={companies}
                                value={candidateDetails.workExperience[0].company}
                                onChange={(value) => setCandidateDetails(prev => ({
                                  ...prev,
                                  workExperience: [{
                                    ...prev.workExperience[0],
                                    company: value
                                  }]
                                }))}
                                placeholder="Select a company"
                                searchPlaceholder="Search companies..."
                              />
                            </div>
                           <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">
                               Duration
                             </label>
                             <input
                               type="text"
                               value={`${candidateDetails.workExperience[0].startDate} - ${candidateDetails.workExperience[0].endDate || 'Present'}`}
                               onChange={(e) => {
                                 const [start, end] = e.target.value.split(' - ');
                                 setCandidateDetails(prev => ({
                                   ...prev,
                                   workExperience: [{
                                     ...prev.workExperience[0],
                                     startDate: start || '',
                                     endDate: end || ''
                                   }]
                                 }));
                               }}
                               className="input-field"
                               placeholder="August 2025 - Present"
                             />
                           </div>
                         </div>
                         
                         <div>
                           <label className="block text-sm font-medium text-gray-700 mb-1">
                             Key Achievements
                           </label>
                           <textarea
                             value={candidateDetails.workExperience[0].achievements.join('\n')}
                             onChange={(e) => setCandidateDetails(prev => ({
                               ...prev,
                               workExperience: [{
                                 ...prev.workExperience[0],
                                 achievements: e.target.value.split('\n').filter(achievement => achievement.trim())
                               }]
                             }))}
                             className="input-field"
                             rows="4"
                             placeholder="• Developed a real-time traffic classification system with FastAPI and MongoDB, improving detection accuracy by 18%
• Led a team of 3 developers to deliver a new feature ahead of schedule
• Reduced API response time by 25% through optimization techniques"
                           />
                           <p className="text-sm text-gray-500 mt-1">
                             Use bullet points with action verbs and metrics. Focus on achievements, not just duties.
                           </p>
                         </div>
                       </div>
                     </div>
                     
                     {/* Education Section */}
                     <div className="card">
                       <h3 className="text-lg font-semibold text-gray-900 mb-4">Education</h3>
                       <div className="space-y-4">
                                                   <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Degree & Major
                              </label>
                              <SearchableDropdown
                                options={degrees}
                                value={candidateDetails.education[0].degree}
                                onChange={(value) => setCandidateDetails(prev => ({
                                  ...prev,
                                  education: [{
                                    ...prev.education[0],
                                    degree: value
                                  }]
                                }))}
                                placeholder="Select a degree"
                                searchPlaceholder="Search degrees..."
                              />
                            </div>
                                                       <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Institution
                              </label>
                              <SearchableDropdown
                                options={institutions}
                                value={candidateDetails.education[0].institution}
                                onChange={(value) => setCandidateDetails(prev => ({
                                  ...prev,
                                  education: [{
                                    ...prev.education[0],
                                    institution: value
                                  }]
                                }))}
                                placeholder="Select an institution"
                                searchPlaceholder="Search institutions..."
                              />
                            </div>
                         </div>
                         
                         <div className="grid md:grid-cols-2 gap-4">
                           <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">
                               Graduation Year
                             </label>
                             <input
                               type="text"
                               value={candidateDetails.education[0].year}
                               onChange={(e) => setCandidateDetails(prev => ({
                                 ...prev,
                                 education: [{
                                   ...prev.education[0],
                                   year: e.target.value
                                 }]
                               }))}
                               className="input-field"
                               placeholder="2025"
                             />
                           </div>
                           <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">
                               GPA (Optional)
                             </label>
                             <input
                               type="text"
                               value={candidateDetails.education[0].gpa}
                               onChange={(e) => setCandidateDetails(prev => ({
                                 ...prev,
                                 education: [{
                                   ...prev.education[0] 
                                 }]
                               }))}
                               className="input-field"
                               placeholder="9.8"
                             />
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
                                  </div>
               )}

               {activeTab === 'template' && (
                 <div className="card">
                   <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Your Template</h3>
                   <p className="text-gray-600 mb-6">
                     Select a resume template that best matches your industry and personal style.
                   </p>
                   
                   <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                     {/* Modern Template */}
                     <div
                       onClick={() => setSelectedTemplate('modern')}
                       className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:shadow-md ${
                         selectedTemplate === 'modern'
                           ? 'border-primary-500 bg-primary-50'
                           : 'border-gray-200 hover:border-gray-300'
                       }`}
                     >
                       <div className="text-center">
                         <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-3 flex items-center justify-center">
                           <FileText className="w-6 h-6 text-white" />
                         </div>
                         <h4 className="font-semibold text-gray-900 mb-1">Modern</h4>
                         <p className="text-sm text-gray-600">Clean, professional design with subtle gradients</p>
                         <div className="mt-3 space-y-1">
                           <div className="h-2 bg-gray-200 rounded"></div>
                           <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                           <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                         </div>
                       </div>
                       {selectedTemplate === 'modern' && (
                         <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                           </svg>
                         </div>
                       )}
                     </div>

                     {/* Classic Template */}
                     <div
                       onClick={() => setSelectedTemplate('classic')}
                       className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:shadow-md ${
                         selectedTemplate === 'classic'
                           ? 'border-primary-500 bg-primary-50'
                           : 'border-gray-200 hover:border-gray-300'
                       }`}
                     >
                       <div className="text-center">
                         <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg mx-auto mb-3 flex items-center justify-center">
                           <FileText className="w-6 h-6 text-white" />
                         </div>
                         <h4 className="font-semibold text-gray-900 mb-1">Classic</h4>
                         <p className="text-sm text-gray-600">Traditional layout with strong typography</p>
                         <div className="mt-3 space-y-1">
                           <div className="h-2 bg-gray-300 rounded"></div>
                           <div className="h-2 bg-gray-300 rounded"></div>
                           <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                         </div>
                       </div>
                       {selectedTemplate === 'classic' && (
                         <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                           </svg>
                         </div>
                       )}
                     </div>

                     {/* Creative Template */}
                     <div
                       onClick={() => setSelectedTemplate('creative')}
                       className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:shadow-md ${
                         selectedTemplate === 'creative'
                           ? 'border-primary-500 bg-primary-50'
                           : 'border-gray-200 hover:border-gray-300'
                       }`}
                     >
                       <div className="text-center">
                         <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                           <FileText className="w-6 h-6 text-white" />
                         </div>
                         <h4 className="font-semibold text-gray-900 mb-1">Creative</h4>
                         <p className="text-sm text-gray-600">Bold colors and modern layout for creative roles</p>
                         <div className="mt-3 space-y-1">
                           <div className="h-2 bg-pink-200 rounded"></div>
                           <div className="h-2 bg-orange-200 rounded w-4/5"></div>
                           <div className="h-2 bg-pink-200 rounded w-3/5"></div>
                         </div>
                       </div>
                       {selectedTemplate === 'creative' && (
                         <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                           </svg>
                         </div>
                       )}
                     </div>

                     {/* Minimal Template */}
                     <div
                       onClick={() => setSelectedTemplate('minimal')}
                       className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:shadow-md ${
                         selectedTemplate === 'minimal'
                           ? 'border-primary-500 bg-primary-50'
                           : 'border-gray-200 hover:border-gray-300'
                       }`}
                     >
                       <div className="text-center">
                         <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg mx-auto mb-3 flex items-center justify-center">
                           <FileText className="w-6 h-6 text-white" />
                         </div>
                         <h4 className="font-semibold text-gray-900 mb-1">Minimal</h4>
                         <p className="text-sm text-gray-600">Simple, clean design with lots of white space</p>
                         <div className="mt-3 space-y-1">
                           <div className="h-2 bg-gray-100 rounded"></div>
                           <div className="h-2 bg-gray-100 rounded w-1/2"></div>
                           <div className="h-2 bg-gray-100 rounded w-1/3"></div>
                         </div>
                       </div>
                       {selectedTemplate === 'minimal' && (
                         <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                           </svg>
                         </div>
                       )}
                     </div>

                     {/* Executive Template */}
                     <div
                       onClick={() => setSelectedTemplate('executive')}
                       className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:shadow-md ${
                         selectedTemplate === 'executive'
                           ? 'border-primary-500 bg-primary-50'
                           : 'border-gray-200 hover:border-gray-300'
                       }`}
                     >
                       <div className="text-center">
                         <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-lg mx-auto mb-3 flex items-center justify-center">
                           <FileText className="w-6 h-6 text-white" />
                         </div>
                         <h4 className="font-semibold text-gray-900 mb-1">Executive</h4>
                         <p className="text-sm text-gray-600">Sophisticated design for senior positions</p>
                         <div className="mt-3 space-y-1">
                           <div className="h-2 bg-indigo-200 rounded"></div>
                           <div className="h-2 bg-purple-200 rounded w-5/6"></div>
                           <div className="h-2 bg-indigo-200 rounded w-2/3"></div>
                         </div>
                       </div>
                       {selectedTemplate === 'executive' && (
                         <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                           </svg>
                         </div>
                       )}
                     </div>

                     {/* Tech Template */}
                     <div
                       onClick={() => setSelectedTemplate('tech')}
                       className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:shadow-md ${
                         selectedTemplate === 'tech'
                           ? 'border-primary-500 bg-primary-50'
                           : 'border-gray-200 hover:border-gray-300'
                       }`}
                     >
                       <div className="text-center">
                         <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg mx-auto mb-3 flex items-center justify-center">
                           <FileText className="w-6 h-6 text-white" />
                         </div>
                         <h4 className="font-semibold text-gray-900 mb-1">Tech</h4>
                         <p className="text-sm text-gray-600">Modern design perfect for tech professionals</p>
                         <div className="mt-3 space-y-1">
                           <div className="h-2 bg-cyan-200 rounded"></div>
                           <div className="h-2 bg-blue-200 rounded w-4/5"></div>
                           <div className="h-2 bg-cyan-200 rounded w-3/5"></div>
                         </div>
                       </div>
                       {selectedTemplate === 'tech' && (
                         <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                           </svg>
                         </div>
                       )}
                     </div>
                   </div>

                                       <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">Template Features:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• <strong>Modern:</strong> Clean design with subtle gradients and modern typography</li>
                        <li>• <strong>Classic:</strong> Traditional layout with strong, professional appearance</li>
                        <li>• <strong>Creative:</strong> Bold colors and modern layout for creative industries</li>
                        <li>• <strong>Minimal:</strong> Simple, clean design with lots of white space</li>
                        <li>• <strong>Executive:</strong> Sophisticated design for senior and executive positions</li>
                        <li>• <strong>Tech:</strong> Modern design optimized for technology professionals</li>
                      </ul>
                    </div>

                    {/* Template Preview */}
                    <div className="mt-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Preview:</h4>
                      <div className="bg-white border rounded-lg p-4 max-h-96 overflow-y-auto">
                        <pre className="text-xs text-gray-800 whitespace-pre-wrap font-mono">
                          {formatResume(dummyResumeData, selectedTemplate)}
                        </pre>
                      </div>
                    </div>
                 </div>
               )}

               {activeTab === 'job' && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Information</h3>
                  <div className="space-y-4">
                                                               <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Job Title *
                        </label>
                        <SearchableDropdown
                          options={jobTitles}
                          value={jobDetails.jobTitle}
                          onChange={(value) => setJobDetails(prev => ({
                            ...prev,
                            jobTitle: value
                          }))}
                          placeholder="Select a job title"
                          searchPlaceholder="Search job titles..."
                        />
                      </div>
                    
                                                               <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company Name *
                        </label>
                        <SearchableDropdown
                          options={companies}
                          value={jobDetails.companyName}
                          onChange={(value) => setJobDetails(prev => ({
                            ...prev,
                            companyName: value
                          }))}
                          placeholder="Select a company"
                          searchPlaceholder="Search companies..."
                        />
                      </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Job Description *
                      </label>
                      <textarea
                        value={jobDetails.jobDescription}
                        onChange={(e) => setJobDetails(prev => ({
                          ...prev,
                          jobDescription: e.target.value
                        }))}
                        className="input-field"
                        rows="8"
                        placeholder="Paste the full job description here..."
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:sticky lg:top-8">
              <div className="card">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Ready to Generate?
                  </h3>
                  <p className="text-gray-600">
                    Fill in your details and job requirements, then click generate.
                  </p>
                </div>

                                 <div className="space-y-3">
                   <button
                     onClick={handleLoadSampleData}
                     className="w-full btn-secondary py-2 text-sm font-medium flex items-center justify-center space-x-2"
                   >
                     <FileText className="w-4 h-4" />
                     <span>Try with Sample Data</span>
                   </button>
                   
                   <button
                     onClick={handleGenerate}
                     disabled={isGenerating}
                     className="w-full btn-primary py-3 text-lg font-medium flex items-center justify-center space-x-2"
                   >
                     {isGenerating ? (
                       <>
                         <RefreshCw className="w-5 h-5 animate-spin" />
                         <span>Generating...</span>
                       </>
                     ) : (
                       <>
                         <Sparkles className="w-5 h-5" />
                         <span>Generate Documents</span>
                       </>
                     )}
                   </button>
                 </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Your Documents Are Ready!
              </h2>
              <p className="text-gray-600">
                Here are your AI-generated resume and cover letter.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="card">
                                 <div className="flex justify-between items-center mb-4">
                   <div className="flex items-center">
                     <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                       <FileText className="w-5 h-5 mr-2" />
                       Resume
                     </h3>
                     <span className="ml-3 px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full capitalize">
                       {selectedTemplate} Template
                     </span>
                   </div>
                  <div className="flex space-x-2">
                                         <button
                       onClick={() => {
                         navigator.clipboard.writeText(formatResume(generatedResume, selectedTemplate));
                         toast.success('Copied to clipboard!');
                       }}
                       className="btn-secondary text-sm"
                     >
                       <Copy className="w-4 h-4 mr-1" />
                       Copy
                     </button>
                     <button
                       onClick={() => {
                         const blob = new Blob([formatResume(generatedResume, selectedTemplate)], { type: 'text/plain' });
                         const url = URL.createObjectURL(blob);
                         const a = document.createElement('a');
                         a.href = url;
                         a.download = `resume-${selectedTemplate}.txt`;
                         document.body.appendChild(a);
                         a.click();
                         document.body.removeChild(a);
                         URL.revokeObjectURL(url);
                         toast.success('Document downloaded!');
                       }}
                       className="btn-primary text-sm"
                     >
                       <Download className="w-4 h-4 mr-1" />
                       Download
                     </button>
                  </div>
                </div>
                                 <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
                   <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans">
                     {formatResume(generatedResume, selectedTemplate)}
                   </pre>
                 </div>
              </div>

              <div className="card">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    Cover Letter
                  </h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(formatCoverLetter(generatedCoverLetter));
                        toast.success('Copied to clipboard!');
                      }}
                      className="btn-secondary text-sm"
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </button>
                    <button
                      onClick={() => {
                        const blob = new Blob([formatCoverLetter(generatedCoverLetter)], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'cover-letter.txt';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                        toast.success('Document downloaded!');
                      }}
                      className="btn-primary text-sm"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans">
                    {formatCoverLetter(generatedCoverLetter)}
                  </pre>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => setShowResults(false)}
                className="btn-secondary"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Generate New Documents
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Generator;

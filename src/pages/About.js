import React from 'react';
import { 
  Sparkles, 
  Target, 
  Zap, 
  CheckCircle, 
  Users, 
  Award,
  FileText,
  Shield,
  Globe,
  Heart
} from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'ATS-Optimized',
      description: 'Our resumes are designed to pass Applicant Tracking Systems with relevant keywords and proper formatting.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'AI-Powered',
      description: 'Advanced artificial intelligence analyzes job descriptions and tailors content to match specific requirements.'
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Professional Templates',
      description: 'Clean, modern templates that make your resume stand out while maintaining professionalism.'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Instant Generation',
      description: 'Generate both resume and cover letter in seconds with our intelligent algorithms.'
    }
  ];

  const values = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Privacy First',
      description: 'Your data is secure and never shared with third parties. We prioritize your privacy.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Accessible',
      description: 'Free to use and accessible to everyone, regardless of their background or experience level.'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'User-Focused',
      description: 'Built with users in mind, providing an intuitive and helpful experience.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                About Resumate
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Revolutionizing
              <span className="text-gradient block"> Resume Creation</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Resumate was created to help job seekers create professional, 
              ATS-friendly resumes and cover letters that actually get results.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                We believe that everyone deserves access to professional resume and cover letter tools that can help them land their dream job. Traditional resume writing can be expensive, time-consuming, and often doesn't produce the results job seekers need.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                That's why we created Resumate - an AI-powered platform that analyzes job descriptions and generates tailored, professional documents in minutes. Our technology understands what employers are looking for and helps you present your experience in the most compelling way possible.
              </p>
              <p className="text-lg text-gray-600">
                Whether you're a recent graduate, career changer, or experienced professional, Resumate helps you create documents that stand out and get you noticed by hiring managers.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-100 to-purple-100 rounded-2xl p-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Trusted by Thousands
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Join thousands of professionals who have transformed their careers with Resumate
                  </p>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary-600">10K+</div>
                      <div className="text-sm text-gray-600">Resumes Generated</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary-600">85%</div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary-600">4.9/5</div>
                      <div className="text-sm text-gray-600">User Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Resumate?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform combines cutting-edge technology with proven resume writing strategies.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary-600">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Resumate.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built by Job Seekers, for Job Seekers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our team understands the challenges of job hunting because we've been there ourselves.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Experienced Team
              </h3>
              <p className="text-gray-600">
                Our team includes career coaches, HR professionals, and technology experts who understand what employers look for.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                AI Technology
              </h3>
              <p className="text-gray-600">
                We use the latest AI technology to analyze job descriptions and create tailored, professional documents.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                User-Focused
              </h3>
              <p className="text-gray-600">
                Every feature is designed with our users in mind, making the job application process easier and more effective.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of professionals who have already used Resumate to land their dream jobs.
          </p>
          <a
            href="/generator"
            className="inline-flex items-center space-x-2 bg-white text-primary-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <Sparkles className="w-5 h-5" />
            <span>Start Generating Now</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;

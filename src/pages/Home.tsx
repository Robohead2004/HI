
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Users, Zap, Clock, Award, BookOpen, Target, ChevronRight, Play } from 'lucide-react';
import { useAuth } from '../context/AuthContext';


const Home: React.FC = () => {
  const { isAuthenticated, profileComplete, user } = useAuth();
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer at Google",
      content: "This internship program transformed my career. The hands-on projects and mentorship were invaluable.",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "Michael Chen",
      role: "Product Manager at Microsoft",
      content: "The structured learning path and real-world experience prepared me for my dream job.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "Emily Rodriguez",
      role: "Data Scientist at Netflix",
      content: "Amazing program with excellent mentors. The certificate really helped in my job applications.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isAuthenticated && user && !user.role) {
      navigate('/complete-profile');
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <Award className="w-4 h-4 mr-2" />
              Industry-Leading Internship Program
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6">
              Launch Your{' '}
              <span className="text-yellow-300">Tech Career</span>
              <br />
              with Expert Mentorship
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Join thousands of successful interns who've transformed their careers through our 
              comprehensive, project-based learning program with real industry experience.
            </p>
            
            {!isAuthenticated ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/login"
                  className="inline-flex items-center px-8 py-4 text-lg font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Link>
                <button className="inline-flex items-center px-8 py-4 text-lg font-medium text-white border-2 border-white rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-200">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Learn More
                </button>
              </div>
            ) : profileComplete ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Target className="w-5 h-5 mr-2" />
                Continue Learning
              </Link>
            ) : (
              <Link
                to="/complete-profile"
                className="inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <ChevronRight className="w-5 h-5 mr-2" />
                Complete Profile
              </Link>
            )}
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-white">
              <div className="text-center">
                <div className="text-3xl font-bold">5000+</div>
                <div className="text-blue-200">Successful Interns</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">95%</div>
                <div className="text-blue-200">Job Placement Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">6 Months</div>
                <div className="text-blue-200">Average Program Duration</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Program Overview */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Internship Program?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've designed the most comprehensive internship experience that bridges the gap between academic learning and industry requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6 group-hover:shadow-lg transition-shadow">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Real Projects
              </h3>
              <p className="text-gray-600">
                Work on actual industry projects with real deadlines and deliverables, just like in a professional environment.
              </p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl mb-6 group-hover:shadow-lg transition-shadow">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Expert Mentorship
              </h3>
              <p className="text-gray-600">
                Get guidance from industry professionals who've worked at top tech companies and understand what it takes to succeed.
              </p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl mb-6 group-hover:shadow-lg transition-shadow">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Flexible Timeline
              </h3>
              <p className="text-gray-600">
                Complete your internship at your own pace with customizable duration and deadlines that fit your schedule.
              </p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl mb-6 group-hover:shadow-lg transition-shadow">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Verified Certificate
              </h3>
              <p className="text-gray-600">
                Earn an industry-recognized certificate upon completion that showcases your skills to potential employers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Path */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Learning Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow our structured path from beginner to industry-ready professional
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
            
            <div className="space-y-12">
              {[
                {
                  phase: "Phase 1",
                  title: "Foundation & Onboarding",
                  description: "Get familiar with tools, technologies, and team processes",
                  duration: "Week 1-2",
                  color: "from-blue-500 to-blue-600"
                },
                {
                  phase: "Phase 2", 
                  title: "Skill Development",
                  description: "Work on guided projects to build core competencies",
                  duration: "Week 3-8",
                  color: "from-green-500 to-green-600"
                },
                {
                  phase: "Phase 3",
                  title: "Real Project Work",
                  description: "Contribute to actual company projects with increasing responsibility",
                  duration: "Week 9-20",
                  color: "from-orange-500 to-orange-600"
                },
                {
                  phase: "Phase 4",
                  title: "Capstone & Certification",
                  description: "Complete final project and receive your verified certificate",
                  duration: "Week 21-24",
                  color: "from-purple-500 to-purple-600"
                }
              ].map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                      <div className={`inline-block px-3 py-1 bg-gradient-to-r ${item.color} text-white text-sm font-medium rounded-full mb-3`}>
                        {item.phase}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 mb-3">{item.description}</p>
                      <div className="text-sm text-gray-500 font-medium">{item.duration}</div>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className={`w-4 h-4 bg-gradient-to-r ${item.color} rounded-full border-4 border-white shadow-lg`}></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Hear from our alumni who've transformed their careers
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
              <div className="mb-6">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <blockquote className="text-xl text-gray-700 italic mb-4">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>
                <div className="font-semibold text-gray-900">{testimonials[currentTestimonial].name}</div>
                <div className="text-gray-600">{testimonials[currentTestimonial].role}</div>
              </div>
            </div>
            
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Platform Features
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need for a successful internship experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Secure Authentication
              </h3>
              <p className="text-gray-600">
                Google OAuth2 integration with session management for secure user authentication.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-xl mb-6">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Role-Based Access
              </h3>
              <p className="text-gray-600">
                Different dashboards and permissions based on user roles (Intern/Admin).
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-xl mb-6">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Modern Stack
              </h3>
              <p className="text-gray-600">
                Built with React, Node.js, Express, MySQL, and TailwindCSS for optimal performance.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of successful professionals who started their careers with our internship program.
          </p>
          {!isAuthenticated && (
            <Link
              to="/login"
              className="inline-flex items-center px-8 py-4 text-lg font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Play className="w-5 h-5 mr-2" />
              Get Started Today
            </Link>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2024 InternshipPro. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
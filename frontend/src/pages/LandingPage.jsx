import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layout, Users, Calendar, BarChart3, Bell } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100 py-4 px-6 md:px-12 flex justify-between items-center bg-white sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Layout className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">TaskFlow</span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
        </div>
        <div className="flex space-x-4">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">Log in</Link>
          <Link to="/register" className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-6 md:px-12 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span>TaskFlow 2.0 is now live!</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
          Plan. Collaborate. <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Get Things Done.</span>
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-3xl mx-auto leading-relaxed">
          Manage projects, organize tasks, collaborate with your team, and achieve your goals from one powerful workspace. Built for modern teams.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link to="/register" className="w-full sm:w-auto px-8 py-4 text-base font-semibold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl flex items-center justify-center">
            Start for free <ArrowRight size={18} className="ml-2" />
          </Link>
          <a href="#demo" className="w-full sm:w-auto px-8 py-4 text-base font-semibold bg-white text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center">
            View Live Demo
          </a>
        </div>
        
        {/* Dashboard Preview Image Mock */}
        <div className="mt-20 relative mx-auto max-w-5xl">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
          <div className="bg-gray-100 rounded-2xl border border-gray-200 shadow-2xl overflow-hidden flex items-center justify-center aspect-video relative">
            {/* Minimal abstract representation of dashboard */}
            <div className="absolute top-0 left-0 right-0 h-12 bg-gray-50 border-b border-gray-200 flex items-center px-4 space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="w-full h-full pt-12 flex">
              <div className="w-1/5 border-r border-gray-200 bg-gray-50 p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-8"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                <div className="h-3 bg-blue-200 rounded w-4/5"></div>
              </div>
              <div className="w-4/5 p-6 bg-white flex flex-col">
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
                <div className="flex space-x-4 mb-6">
                  <div className="flex-1 h-24 bg-blue-50 rounded-lg border border-blue-100"></div>
                  <div className="flex-1 h-24 bg-green-50 rounded-lg border border-green-100"></div>
                  <div className="flex-1 h-24 bg-purple-50 rounded-lg border border-purple-100"></div>
                </div>
                <div className="flex-1 bg-gray-50 rounded-lg border border-gray-100 flex space-x-4 p-4">
                   <div className="flex-1 bg-white rounded shadow-sm border border-gray-100 p-3 space-y-3">
                     <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                     <div className="h-16 bg-gray-100 rounded w-full"></div>
                     <div className="h-16 bg-gray-100 rounded w-full"></div>
                   </div>
                   <div className="flex-1 bg-white rounded shadow-sm border border-gray-100 p-3 space-y-3">
                     <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                     <div className="h-16 bg-gray-100 rounded w-full"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need to manage work</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Powerful features designed to help your team succeed without the clutter.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Layout size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Kanban Boards</h3>
              <p className="text-gray-500 leading-relaxed">Visualize your workflow with intuitive drag-and-drop Kanban boards. Keep track of what's to do, in progress, and done.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Team Collaboration</h3>
              <p className="text-gray-500 leading-relaxed">Invite team members, assign tasks, and communicate in context with comments and attachments.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Advanced Analytics</h3>
              <p className="text-gray-500 leading-relaxed">Gain insights into your team's productivity with beautiful, interactive charts and real-time reporting.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                <Calendar size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Calendar View</h3>
              <p className="text-gray-500 leading-relaxed">Never miss a deadline. View all your tasks, project milestones, and meetings in a unified calendar.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6">
                <Bell size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Notifications</h3>
              <p className="text-gray-500 leading-relaxed">Stay updated on what matters most. Get notified about mentions, upcoming deadlines, and task changes.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Goal Tracking</h3>
              <p className="text-gray-500 leading-relaxed">Set project priorities, establish clear milestones, and track your progress towards the finish line.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Layout className="text-blue-400" size={24} />
              <span className="text-2xl font-bold tracking-tight">TaskFlow</span>
            </div>
            <p className="text-gray-400 text-sm">Empowering teams to do their best work, together.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 TaskFlow Inc. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {/* Social Icons Placeholder */}
            <div className="w-6 h-6 bg-gray-800 rounded-full"></div>
            <div className="w-6 h-6 bg-gray-800 rounded-full"></div>
            <div className="w-6 h-6 bg-gray-800 rounded-full"></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

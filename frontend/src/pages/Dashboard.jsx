import React from 'react';
import { CheckCircle2, Clock, Users, ArrowUpRight, FolderKanban } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const stats = [
    { name: 'Total Projects', value: '12', icon: FolderKanban, color: 'bg-blue-500' },
    { name: 'Pending Tasks', value: '34', icon: Clock, color: 'bg-yellow-500' },
    { name: 'Overdue Tasks', value: '5', icon: CheckCircle2, color: 'bg-red-500' },
    { name: 'Team Members', value: '8', icon: Users, color: 'bg-green-500' },
  ];

  const recentActivity = [
    { id: 1, user: 'Alice Smith', action: 'completed task', target: 'Update landing page', time: '2 hours ago' },
    { id: 2, user: 'Bob Johnson', action: 'created project', target: 'Mobile App V2', time: '4 hours ago' },
    { id: 3, user: 'Charlie Brown', action: 'commented on', target: 'API Integration', time: 'Yesterday' },
    { id: 4, user: 'Diana Prince', action: 'uploaded file', target: 'Q3 Report.pdf', time: 'Yesterday' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Welcome back! Here's what's happening with your projects today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg border border-gray-100">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`p-3 rounded-md ${item.color}`}>
                    <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">{item.value}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <Link to="/projects" className="font-medium text-indigo-600 hover:text-indigo-900 flex items-center">
                  View all <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white shadow rounded-lg border border-gray-100">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <ul className="space-y-6">
              {recentActivity.map((activity, activityIdx) => (
                <li key={activity.id}>
                  <div className="flex space-x-3">
                    <img
                      className="h-10 w-10 rounded-full bg-gray-200"
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(activity.user)}&background=random`}
                      alt=""
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium">{activity.user}</h3>
                        <p className="text-sm text-gray-500">{activity.time}</p>
                      </div>
                      <p className="text-sm text-gray-500">
                        {activity.action} <span className="font-medium text-gray-900">{activity.target}</span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick Actions / Team */}
        <div className="bg-white shadow rounded-lg border border-gray-100">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Team Online</h3>
          </div>
          <div className="p-6">
            <div className="flex flex-col space-y-4">
              {['Alice Smith', 'Bob Johnson', 'Eve Adams'].map((member) => (
                <div key={member} className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      className="h-8 w-8 rounded-full"
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member)}&background=random`}
                      alt=""
                    />
                    <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-green-400 ring-2 ring-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">{member}</span>
                </div>
              ))}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => toast.success('Invite link copied to clipboard!')}
                  className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Invite Member
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

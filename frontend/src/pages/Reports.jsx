import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { ChevronDown, BarChart3, TrendingUp, PieChart as PieIcon, CheckSquare } from 'lucide-react';

// Project-specific data mappings
const reportsData = {
  'All Projects': {
    taskData: [
      { name: 'Mon', completed: 12, pending: 5 },
      { name: 'Tue', completed: 19, pending: 8 },
      { name: 'Wed', completed: 15, pending: 10 },
      { name: 'Thu', completed: 22, pending: 12 },
      { name: 'Fri', completed: 28, pending: 6 },
      { name: 'Sat', completed: 10, pending: 2 },
      { name: 'Sun', completed: 5, pending: 1 },
    ],
    statusData: [
      { name: 'Completed', value: 15 },
      { name: 'In Progress', value: 8 },
      { name: 'Planning', value: 4 },
      { name: 'On Hold', value: 2 },
    ],
    metrics: {
      avgTime: '2.4 Days',
      onTime: '92%',
      overdue: '3.5%',
      hours: '1,248'
    }
  },
  'Website Redesign': {
    taskData: [
      { name: 'Mon', completed: 2, pending: 1 },
      { name: 'Tue', completed: 3, pending: 2 },
      { name: 'Wed', completed: 1, pending: 1 },
      { name: 'Thu', completed: 4, pending: 0 },
      { name: 'Fri', completed: 3, pending: 1 },
      { name: 'Sat', completed: 1, pending: 0 },
      { name: 'Sun', completed: 0, pending: 0 },
    ],
    statusData: [
      { name: 'In Progress', value: 12 }
    ],
    metrics: {
      avgTime: '3.1 Days',
      onTime: '85%',
      overdue: '8.3%',
      hours: '240'
    }
  },
  'Mobile App V2': {
    taskData: [
      { name: 'Mon', completed: 0, pending: 4 },
      { name: 'Tue', completed: 0, pending: 6 },
      { name: 'Wed', completed: 0, pending: 5 },
      { name: 'Thu', completed: 0, pending: 3 },
      { name: 'Fri', completed: 0, pending: 4 },
      { name: 'Sat', completed: 0, pending: 1 },
      { name: 'Sun', completed: 0, pending: 1 },
    ],
    statusData: [
      { name: 'Planning', value: 24 }
    ],
    metrics: {
      avgTime: 'N/A',
      onTime: '0%',
      overdue: '0%',
      hours: '45'
    }
  },
  'Marketing Campaign': {
    taskData: [
      { name: 'Mon', completed: 3, pending: 0 },
      { name: 'Tue', completed: 4, pending: 0 },
      { name: 'Wed', completed: 2, pending: 0 },
      { name: 'Thu', completed: 3, pending: 0 },
      { name: 'Fri', completed: 2, pending: 0 },
      { name: 'Sat', completed: 1, pending: 0 },
      { name: 'Sun', completed: 0, pending: 0 },
    ],
    statusData: [
      { name: 'Completed', value: 15 }
    ],
    metrics: {
      avgTime: '1.2 Days',
      onTime: '100%',
      overdue: '0%',
      hours: '180'
    }
  }
};

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

const Reports = () => {
  const [selectedProject, setSelectedProject] = useState('All Projects');
  const [isOpen, setIsOpen] = useState(false);

  const currentData = reportsData[selectedProject] || reportsData['All Projects'];

  return (
    <div className="p-6">
      {/* Header with Project Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
          <p className="text-gray-500 text-sm mt-1">Insights on your team's performance and project progress</p>
        </div>

        {/* Dropdown Selector */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between w-64 bg-white border border-gray-200 hover:border-gray-300 rounded-xl px-4 py-2.5 shadow-sm text-sm font-medium text-gray-700 transition-colors"
          >
            <span className="flex items-center">
              <BarChart3 className="mr-2 h-4 w-4 text-indigo-500" />
              {selectedProject}
            </span>
            <ChevronDown className="ml-2 h-4 w-4 text-gray-400" />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl shadow-lg bg-white border border-gray-100 py-1 z-10">
              {Object.keys(reportsData).map((projName) => (
                <button
                  key={projName}
                  onClick={() => {
                    setSelectedProject(projName);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                    selectedProject === projName
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {projName}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
            <CheckSquare className="mr-2 h-5 w-5 text-blue-500" />
            Task Completion (Last 7 Days)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentData.taskData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                <Legend iconType="circle" />
                <Bar dataKey="completed" name="Completed Tasks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" name="Pending Tasks" fill="#93c5fd" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
            <TrendingUp className="mr-2 h-5 w-5 text-emerald-500" />
            Productivity Trend
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentData.taskData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                <Line type="monotone" dataKey="completed" name="Completed" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-1">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
            <PieIcon className="mr-2 h-5 w-5 text-indigo-500" />
            Project Status Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={currentData.statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {currentData.statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-1 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Key Metrics ({selectedProject})</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div className="text-blue-500 text-sm font-medium mb-1">Avg Completion Time</div>
              <div className="text-2xl font-bold text-blue-700">{currentData.metrics.avgTime}</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
              <div className="text-green-500 text-sm font-medium mb-1">On-Time Delivery</div>
              <div className="text-2xl font-bold text-green-700">{currentData.metrics.onTime}</div>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-100">
              <div className="text-amber-500 text-sm font-medium mb-1">Overdue Rate</div>
              <div className="text-2xl font-bold text-amber-700">{currentData.metrics.overdue}</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
              <div className="text-purple-500 text-sm font-medium mb-1">Total Hours Logged</div>
              <div className="text-2xl font-bold text-purple-700">{currentData.metrics.hours}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;

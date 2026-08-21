import React, { useState, useEffect } from 'react';
import { Bell, Lock, User, Palette, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { updateProfile, signOut } from 'firebase/auth';
import { auth } from '../config/firebase';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { user, setUser } = useAuthStore();
  
  // Default values
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Senior Developer');
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    if (user) {
      const parts = (user.name || '').split(' ');
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to log out.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) {
      toast.error('You must be logged in to save settings.');
      return;
    }

    setIsSaving(true);
    try {
      const fullName = `${firstName} ${lastName}`.trim();
      await updateProfile(auth.currentUser, {
        displayName: fullName
      });
      setUser({ ...user, name: fullName });
      toast.success('Account settings saved successfully!');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your account preferences and settings</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          <button className="w-full text-left px-4 py-2 bg-blue-50 text-blue-700 font-medium rounded-lg flex items-center">
            <User size={18} className="mr-3" /> Account
          </button>
          <button onClick={() => toast('Security settings coming soon')} className="w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 font-medium rounded-lg flex items-center transition-colors">
            <Lock size={18} className="mr-3" /> Security
          </button>
          <button onClick={() => toast('Notification settings coming soon')} className="w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 font-medium rounded-lg flex items-center transition-colors">
            <Bell size={18} className="mr-3" /> Notifications
          </button>
          <button onClick={() => toast('Appearance settings coming soon')} className="w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 font-medium rounded-lg flex items-center transition-colors">
            <Palette size={18} className="mr-3" /> Appearance
          </button>
          <div className="pt-4 mt-4 border-t border-gray-100">
            <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 hover:text-red-700 font-medium rounded-lg flex items-center transition-colors">
              <LogOut size={18} className="mr-3" /> Sign out
            </button>
          </div>
        </div>

        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-6 border-b border-gray-100 pb-4">Account Information</h2>
          
          <form className="space-y-6" onSubmit={handleSave}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input 
                  type="text" 
                  value={firstName} 
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input 
                  type="text" 
                  value={lastName} 
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                value={email} 
                disabled
                className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 focus:outline-none" 
              />
              <p className="text-xs text-gray-500 mt-1">Email address cannot be changed directly.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role / Title</label>
              <input 
                type="text" 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            
            <p className="text-xs text-gray-500 border-t pt-4">
              Note: Profile picture uploads require Firebase Storage configuration. Name updates will sync immediately with Firebase Authentication.
            </p>

            <div className="pt-2 flex justify-end">
              <button 
                type="submit" 
                disabled={isSaving}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm transition-colors disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;

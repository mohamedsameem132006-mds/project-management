import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Mail, Briefcase, Calendar, CheckCircle, X, Camera } from 'lucide-react';
import { updateProfile } from 'firebase/auth';
import { auth } from '../config/firebase';
import toast from 'react-hot-toast';

const CLOUDINARY_CLOUD = 'kyicoaj9';
const CLOUDINARY_PRESET = 'taskflow_avatars';


const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(user?.name || '');
  const [isSaving, setIsSaving] = useState(false);

  // Mock data if user is not fully populated
  const profileData = {
    name: user?.name || 'Jane Doe',
    email: user?.email || 'jane@example.com',
    role: user?.role || 'Senior Developer',
    joined: 'January 2024',
    bio: 'Passionate about building scalable web applications and intuitive user interfaces. Love to collaborate on complex problems.',
    completedTasks: 142,
    activeProjects: 4
  };

  const [isUploading, setIsUploading] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return toast.error('You must be logged in.');
    
    setIsSaving(true);
    try {
      await updateProfile(auth.currentUser, { displayName: newName });
      setUser({ ...user, name: newName });
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!auth.currentUser) return toast.error('You must be logged in to upload a picture.');

    if (file.size > 5 * 1024 * 1024) {
      return toast.error('Image is too large! Please choose an image under 5MB.');
    }

    setIsUploading(true);
    const toastId = toast.loading('Uploading picture...');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_PRESET);
      formData.append('folder', 'taskflow/avatars');

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/image/upload`,
        { method: 'POST', body: formData }
      );

      if (!response.ok) throw new Error('Upload failed. Please try again.');

      const data = await response.json();
      const photoURL = data.secure_url;

      await updateProfile(auth.currentUser, { photoURL });
      setUser({ ...user, photoURL });

      toast.dismiss(toastId);
      toast.success('Profile picture updated!');
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      toast.dismiss(toastId);
      toast.error(error.message || 'Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
      e.target.value = null;
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end -mt-12 mb-6">
            <div className="relative group">
              <div className="w-24 h-24 bg-white p-1 rounded-full shadow-md">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold">
                    {profileData.name ? profileData.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                )}
              </div>
              <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity m-1">
                <Camera size={20} />
                <span className="text-xs font-medium mt-1">{isUploading ? 'Uploading...' : 'Change'}</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={isUploading} />
              </label>
            </div>
            <button 
              onClick={() => { setNewName(profileData.name); setIsEditing(true); }}
              className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors"
            >
              Edit Profile
            </button>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{profileData.name}</h1>
            <p className="text-gray-500 font-medium">{profileData.role}</p>
          </div>
          
          <div className="mt-6 text-gray-600 leading-relaxed">
            {profileData.bio}
          </div>
          
          <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center text-gray-500 text-sm">
              <Mail size={16} className="mr-2 text-gray-400" />
              {profileData.email}
            </div>
            <div className="flex items-center text-gray-500 text-sm">
              <Calendar size={16} className="mr-2 text-gray-400" />
              Joined {profileData.joined}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
            <CheckCircle size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{profileData.completedTasks}</div>
            <div className="text-sm text-gray-500">Tasks Completed</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <Briefcase size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{profileData.activeProjects}</div>
            <div className="text-sm text-gray-500">Active Projects</div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-semibold text-gray-800 text-lg">Edit Profile</h3>
              <button 
                onClick={() => setIsEditing(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSaveProfile} className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
                <input 
                  type="text" 
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="Enter your name"
                />
              </div>
              <p className="text-xs text-gray-500 mb-6">
                Note: Profile pictures and bio uploads require Firebase Storage to be configured in your project console. Only name updates are supported in this demo.
              </p>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSaving}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;

import React, { useState, useEffect } from 'react';
import { Search, UserPlus, Mail, X, Pencil, Trash2 } from 'lucide-react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, writeBatch } from 'firebase/firestore';
import { db } from '../config/firebase';
import toast from 'react-hot-toast';

const DEFAULT_MEMBERS = [
  { name: 'Alex Johnson', role: 'Project Manager', email: 'alex@example.com', tasks: 12, completed: 8, avatar: 'A' },
  { name: 'Jordan Lee', role: 'Developer', email: 'jordan@example.com', tasks: 15, completed: 14, avatar: 'J' },
  { name: 'Sam Smith', role: 'Designer', email: 'sam@example.com', tasks: 8, completed: 8, avatar: 'S' },
  { name: 'Taylor Swift', role: 'Developer', email: 'taylor@example.com', tasks: 5, completed: 2, avatar: 'T' },
];

const Team = () => {
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [memberForm, setMemberForm] = useState({ name: '', email: '', role: 'Developer' });
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');

  // Fetch team members from Firestore
  const fetchMembers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'members'));
      const membersList = [];
      querySnapshot.forEach((doc) => {
        membersList.push({ id: doc.id, ...doc.data() });
      });

      // If Firestore database is empty, seed it with default data
      if (membersList.length === 0) {
        const batch = writeBatch(db);
        const defaultList = [];
        
        DEFAULT_MEMBERS.forEach((member) => {
          const newDocRef = doc(collection(db, 'members'));
          batch.set(newDocRef, member);
          defaultList.push({ id: newDocRef.id, ...member });
        });
        
        await batch.commit();
        setMembers(defaultList);
      } else {
        setMembers(membersList);
      }
    } catch (error) {
      console.error("Error fetching members:", error);
      toast.error("Failed to load team members from database.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const openAddModal = () => {
    setEditingMember(null);
    setMemberForm({ name: '', email: '', role: 'Developer' });
    setIsModalOpen(true);
  };

  const openEditModal = (member) => {
    setEditingMember(member);
    setMemberForm({ name: member.name, email: member.email, role: member.role });
    setIsModalOpen(true);
  };

  const handleDeleteMember = async (memberId) => {
    const deletedMember = members.find(m => m.id === memberId);
    if (window.confirm(`Are you sure you want to remove ${deletedMember ? deletedMember.name : 'this member'} permanently?`)) {
      const toastId = toast.loading('Removing member...');
      try {
        await deleteDoc(doc(db, 'members', memberId));
        setMembers(members.filter(m => m.id !== memberId));
        toast.success('Team member removed successfully!', { id: toastId });
      } catch (error) {
        console.error("Error deleting member:", error);
        toast.error('Failed to remove team member.', { id: toastId });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!memberForm.name.trim() || !memberForm.email.trim()) return;

    const toastId = toast.loading(editingMember ? 'Updating member...' : 'Adding member...');
    try {
      const avatar = memberForm.name.charAt(0).toUpperCase();
      
      if (editingMember) {
        const memberRef = doc(db, 'members', editingMember.id);
        const updatedData = { ...memberForm, avatar };
        await updateDoc(memberRef, updatedData);
        setMembers(members.map(m => m.id === editingMember.id ? { ...m, ...updatedData } : m));
        toast.success(`${memberForm.name}'s details updated!`, { id: toastId });
      } else {
        const newMember = {
          ...memberForm,
          tasks: 0,
          completed: 0,
          avatar
        };
        const docRef = await addDoc(collection(db, 'members'), newMember);
        setMembers([{ id: docRef.id, ...newMember }, ...members]);
        toast.success(`${memberForm.name} added to the team!`, { id: toastId });
      }
      setIsModalOpen(false);
      setMemberForm({ name: '', email: '', role: 'Developer' });
      setEditingMember(null);
    } catch (error) {
      console.error("Error saving member:", error);
      toast.error('Failed to save team member.', { id: toastId });
    }
  };

  // Filter members based on search query and role filter
  const filteredMembers = members.filter(member => {
    const matchesSearch = (member.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (member.email || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'All Roles' || member.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Team Members</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your team and track their workload (Firestore Connected)</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center shadow-sm"
        >
          <UserPlus size={18} className="mr-2" /> Add Member
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center bg-gray-50 gap-4">
          <div className="relative w-full sm:w-64">
            <input 
              type="text" 
              placeholder="Search members..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
          </div>
          <div className="flex w-full sm:w-auto space-x-2">
            <select 
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
            >
              <option>All Roles</option>
              <option>Project Manager</option>
              <option>Developer</option>
              <option>Designer</option>
              <option>QA Tester</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Workload</th>
                  <th className="px-6 py-4">Productivity</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredMembers.map(member => (
                  <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-3">
                          {member.avatar || 'U'}
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">{member.name}</div>
                          <div className="text-xs text-gray-500 flex items-center mt-0.5">
                            <Mail size={12} className="mr-1" /> {member.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs font-medium">
                        {member.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-800">{member.tasks || 0} Active</div>
                      <div className="text-xs text-gray-500">{member.completed || 0} Completed</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${Math.round(((member.completed || 0) / Math.max((member.tasks || 0) + (member.completed || 0), 1)) * 100)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-right mt-1 text-gray-500">
                        {Math.round(((member.completed || 0) / Math.max((member.tasks || 0) + (member.completed || 0), 1)) * 100)}%
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button 
                          onClick={() => openEditModal(member)}
                          className="text-gray-400 hover:text-blue-600 p-1.5 rounded hover:bg-gray-100 transition-colors"
                          title="Edit Member"
                        >
                          <Pencil size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteMember(member.id)}
                          className="text-gray-400 hover:text-red-600 p-1.5 rounded hover:bg-gray-100 transition-colors"
                          title="Remove Member"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredMembers.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-8 text-gray-500">
                      No team members found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-semibold text-gray-800 text-lg">
                {editingMember ? 'Edit Team Member' : 'Add New Team Member'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={memberForm.name}
                    onChange={(e) => setMemberForm({...memberForm, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={memberForm.email}
                    onChange={(e) => setMemberForm({...memberForm, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                  <select 
                    value={memberForm.role}
                    onChange={(e) => setMemberForm({...memberForm, role: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Developer">Developer</option>
                    <option value="Designer">Designer</option>
                    <option value="Project Manager">Project Manager</option>
                    <option value="QA Tester">QA Tester</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-8">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingMember ? 'Save Changes' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;

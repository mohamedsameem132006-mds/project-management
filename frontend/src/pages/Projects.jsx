import React, { useState, useEffect } from 'react';
import { FolderKanban, Plus, X, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, writeBatch } from 'firebase/firestore';
import { db } from '../config/firebase';
import toast from 'react-hot-toast';

const DEFAULT_PROJECTS = [
  { name: 'Website Redesign', status: 'In Progress', tasks: 12, completed: 8, description: 'Redesigning the main corporate website.' },
  { name: 'Mobile App V2', status: 'Planning', tasks: 24, completed: 0, description: 'Next major release of the iOS/Android app.' },
  { name: 'Marketing Campaign', status: 'Completed', tasks: 15, completed: 15, description: 'Q3 Product launch marketing materials.' }
];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({ name: '', description: '', status: 'Planning' });

  // Fetch projects from Firestore
  const fetchProjects = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'projects'));
      const projectsList = [];
      querySnapshot.forEach((doc) => {
        projectsList.push({ id: doc.id, ...doc.data() });
      });

      // If Firestore is empty, populate with default mock data
      if (projectsList.length === 0) {
        const batch = writeBatch(db);
        const defaultList = [];
        
        DEFAULT_PROJECTS.forEach((proj) => {
          const newDocRef = doc(collection(db, 'projects'));
          batch.set(newDocRef, proj);
          defaultList.push({ id: newDocRef.id, ...proj });
        });
        
        await batch.commit();
        setProjects(defaultList);
      } else {
        setProjects(projectsList);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      toast.error("Failed to load projects from database.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openCreateModal = () => {
    setEditingProject(null);
    setProjectForm({ name: '', description: '', status: 'Planning' });
    setIsModalOpen(true);
  };

  const openEditModal = (project, e) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingProject(project);
    setProjectForm({ name: project.name, description: project.description, status: project.status });
    setIsModalOpen(true);
  };

  const handleDeleteProject = async (projectId, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this project permanently?')) {
      const toastId = toast.loading('Deleting project...');
      try {
        await deleteDoc(doc(db, 'projects', projectId));
        setProjects(projects.filter(p => p.id !== projectId));
        toast.success('Project deleted successfully!', { id: toastId });
      } catch (error) {
        console.error("Error deleting project:", error);
        toast.error('Failed to delete project.', { id: toastId });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!projectForm.name.trim()) return;
    
    const toastId = toast.loading(editingProject ? 'Updating project...' : 'Creating project...');
    try {
      if (editingProject) {
        const projectRef = doc(db, 'projects', editingProject.id);
        await updateDoc(projectRef, projectForm);
        setProjects(projects.map(p => p.id === editingProject.id ? { ...p, ...projectForm } : p));
        toast.success('Project updated successfully!', { id: toastId });
      } else {
        const newProj = {
          ...projectForm,
          tasks: 0,
          completed: 0
        };
        const docRef = await addDoc(collection(db, 'projects'), newProj);
        setProjects([{ id: docRef.id, ...newProj }, ...projects]);
        toast.success('Project created successfully!', { id: toastId });
      }
      setIsModalOpen(false);
      setProjectForm({ name: '', description: '', status: 'Planning' });
      setEditingProject(null);
    } catch (error) {
      console.error("Error saving project:", error);
      toast.error('Failed to save project.', { id: toastId });
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
          <p className="text-gray-500 text-sm mt-1">Manage all your team's projects (Firestore Connected)</p>
        </div>
        <button 
          onClick={openCreateModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center shadow-sm"
        >
          <Plus size={18} className="mr-2" /> New Project
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <div key={project.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
              <div className="flex justify-between items-start mb-4">
                <Link to={`/projects/${project.id}`} className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                  <FolderKanban size={20} />
                </Link>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    project.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    project.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {project.status}
                  </span>
                  
                  {/* Actions */}
                  <div className="flex items-center space-x-1 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={(e) => openEditModal(project, e)}
                      className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-gray-50 rounded transition-colors"
                      title="Edit Project"
                    >
                      <Pencil size={15} />
                    </button>
                    <button 
                      onClick={(e) => handleDeleteProject(project.id, e)}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-gray-50 rounded transition-colors"
                      title="Delete Project"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>

              <Link to={`/projects/${project.id}`} className="block">
                <h3 className="font-semibold text-gray-800 text-lg mb-1 hover:text-indigo-600 transition-colors">{project.name}</h3>
                <p className="text-xs text-gray-500 mb-4 line-clamp-2 min-h-[32px]">{project.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${(project.completed / Math.max(project.tasks || 0, 1)) * 100}%` }}></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{project.completed || 0} / {project.tasks || 0} Tasks</span>
                  <span>{Math.round(((project.completed || 0) / Math.max(project.tasks || 0, 1)) * 100)}%</span>
                </div>
              </Link>
            </div>
          ))}
          {projects.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500 bg-white border rounded-xl">
              No projects found. Click "New Project" to add one.
            </div>
          )}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-semibold text-gray-800 text-lg">
                {editingProject ? 'Edit Project' : 'Create New Project'}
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Name</label>
                  <input 
                    type="text" 
                    required
                    value={projectForm.name}
                    onChange={(e) => setProjectForm({...projectForm, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="e.g. Website Redesign"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea 
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24" 
                    placeholder="Briefly describe the project goals..."
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select 
                    value={projectForm.status}
                    onChange={(e) => setProjectForm({...projectForm, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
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
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;

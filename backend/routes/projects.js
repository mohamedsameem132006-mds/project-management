import express from 'express';
import admin, { db } from '../config/firebase.js';
import { FieldValue } from 'firebase-admin/firestore';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken); // Protect all project routes

// Create a new project
router.post('/', async (req, res) => {
  try {
    const { name, description, status, priority, startDate, dueDate, members } = req.body;
    
    const newProject = {
      name,
      description,
      status: status || 'Planning',
      priority: priority || 'Medium',
      startDate: startDate || new Date().toISOString(),
      dueDate,
      ownerId: req.user.uid,
      members: members || [req.user.uid],
      progress: 0,
      createdAt: FieldValue.serverTimestamp()
    };

    const docRef = await db.collection('projects').add(newProject);
    res.status(201).json({ id: docRef.id, ...newProject });
  } catch (error) {
    res.status(500).json({ error: 'Error creating project', details: error.message });
  }
});

// Get all projects for current user
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('projects')
      .where('members', 'array-contains', req.user.uid)
      .get();
      
    const projects = [];
    snapshot.forEach(doc => {
      projects.push({ id: doc.id, ...doc.data() });
    });
    
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching projects', details: error.message });
  }
});

export default router;

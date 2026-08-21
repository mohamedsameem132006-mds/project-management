import express from 'express';
import admin, { db } from '../config/firebase.js';
import { FieldValue } from 'firebase-admin/firestore';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);

// Create a task
router.post('/', async (req, res) => {
  try {
    const { projectId, title, description, status, priority, assignedTo, dueDate, labels } = req.body;
    
    const newTask = {
      projectId,
      title,
      description: description || '',
      status: status || 'To Do',
      priority: priority || 'Medium',
      assignedTo: assignedTo || null,
      dueDate: dueDate || null,
      labels: labels || [],
      createdBy: req.user.uid,
      createdAt: FieldValue.serverTimestamp()
    };

    const docRef = await db.collection('tasks').add(newTask);
    res.status(201).json({ id: docRef.id, ...newTask });
  } catch (error) {
    res.status(500).json({ error: 'Error creating task', details: error.message });
  }
});

// Get tasks for a project
router.get('/project/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const snapshot = await db.collection('tasks').where('projectId', '==', projectId).get();
      
    const tasks = [];
    snapshot.forEach(doc => {
      tasks.push({ id: doc.id, ...doc.data() });
    });
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching tasks', details: error.message });
  }
});

export default router;

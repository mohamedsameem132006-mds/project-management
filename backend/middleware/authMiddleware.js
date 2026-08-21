import admin from '../config/firebase.js';

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split('Bearer ')[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Error verifying token:', error);
    return res.status(403).json({ error: 'Unauthorized: Invalid token' });
  }
};

export const verifyAdmin = async (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    next();
  } else {
    // Alternatively check firestore user doc for role if custom claims aren't used
    try {
      const userDoc = await admin.firestore().collection('users').doc(req.user.uid).get();
      if (userDoc.exists && userDoc.data().role === 'Admin') {
         next();
      } else {
         return res.status(403).json({ error: 'Forbidden: Admin access required' });
      }
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error checking roles' });
    }
  }
};

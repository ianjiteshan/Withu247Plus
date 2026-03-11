import express from 'express';
import { getNearbyDoctors } from '../controllers/doctorController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Protected routes - require authentication
router.get('/', authenticateToken, getNearbyDoctors);

export default router;

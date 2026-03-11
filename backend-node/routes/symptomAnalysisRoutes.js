import express from 'express';
import { analyzeSymptoms, triageSymptoms, getSymptomHistory } from '../controllers/symptomController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Protected routes - require authentication
router.post('/', authenticateToken, analyzeSymptoms);
router.post('/triage', authenticateToken, triageSymptoms);
router.get('/history', authenticateToken, getSymptomHistory);

export default router;

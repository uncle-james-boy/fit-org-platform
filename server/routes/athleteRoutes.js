import express from 'express';
import { createAthlete, getAthletes } from '../controllers/athleteController.js';
import { protect } from '../middleware/authMiddleware.js'; // ← Import protect

const router = express.Router();

// Public routes (no auth needed)
router.get('/', getAthletes); // Anyone can view athletes

// Protected routes (require login)
router.post('/', protect, createAthlete); // Only logged-in users can add athletes

export default router;
import express from 'express';
import {
  getUserResumes,
  createResume,
  getResumeById,
  updateResume,
  duplicateResume,
  deleteResume,
} from '../controllers/resumeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getUserResumes).post(createResume);
router.route('/:id').get(getResumeById).put(updateResume).delete(deleteResume);
router.post('/:id/duplicate', duplicateResume);

export default router;
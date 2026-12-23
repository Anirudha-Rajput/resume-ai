import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { protect } from '../middleware/authMiddleware.js';
import {
  handleProjectDescription,
  handleProjectAssistant,
  handleProfessionalSummary,
  handleImproveText,
  handleSkillSuggestions,
  handleInterviewQuestions,
} from '../controllers/aiController.js';

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 15,
  message: { success: false, message: 'Too many AI requests. Please wait a minute.' },
});

router.use(protect, aiLimiter);

router.post('/project-description', handleProjectDescription);
router.post('/project-assistant', handleProjectAssistant);
router.post('/professional-summary', handleProfessionalSummary);
router.post('/improve-text', handleImproveText);
router.post('/skill-suggestions', handleSkillSuggestions);
router.post('/interview-questions', handleInterviewQuestions);

export default router;
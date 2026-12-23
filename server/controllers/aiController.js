import * as geminiService from '../services/geminiService.js';
import ApiError from '../utils/ApiError.js';

export const handleProjectDescription = async (req, res, next) => {
  try {
    const { name, technologies, rawDescription } = req.body;
    if (!rawDescription || rawDescription.trim().length < 10) {
      throw new ApiError(400, 'Please enter at least a short sentence describing your project.');
    }
    const result = await geminiService.generateProjectBullets({
      name,
      technologies: Array.isArray(technologies) ? technologies : [],
      rawDescription,
    });
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const handleProjectAssistant = async (req, res, next) => {
  try {
    const { problem, technologies, features, contribution, challenges } = req.body;
    if (!problem || !technologies) {
      throw new ApiError(400, 'Please answer at least the problem solved and technologies used.');
    }
    const result = await geminiService.runProjectAssistant({
      problem,
      technologies,
      features: features || 'Not specified',
      contribution: contribution || 'Not specified',
      challenges: challenges || 'Not specified',
    });
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const handleProfessionalSummary = async (req, res, next) => {
  try {
    const { education, skills, projects } = req.body;
    const result = await geminiService.generateProfessionalSummary({
      education,
      skills,
      projects,
    });
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const handleImproveText = async (req, res, next) => {
  try {
    const { text, context } = req.body;
    if (!text || !text.trim()) {
      throw new ApiError(400, 'Please provide text to improve.');
    }
    const result = await geminiService.improveText({ text, context });
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const handleSkillSuggestions = async (req, res, next) => {
  try {
    const { projects, existingSkills } = req.body;
    if (!projects || projects.length === 0) {
      throw new ApiError(400, 'Add at least one project to get relevant skill suggestions.');
    }
    const result = await geminiService.suggestSkills({ projects, existingSkills });
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const handleInterviewQuestions = async (req, res, next) => {
  try {
    const { projectName, technologies, bullets } = req.body;
    if (!projectName) {
      throw new ApiError(400, 'Project name is required.');
    }
    const result = await geminiService.generateInterviewQuestions({
      projectName,
      technologies,
      bullets,
    });
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};
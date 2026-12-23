import Resume from '../models/resumeModel.js';
import ApiError from '../utils/ApiError.js';

// @desc    Get all resumes for logged-in user (sorted by most recently edited)
// @route   GET /api/resumes
// @access  Private
export const getUserResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.status(200).json({ success: true, count: resumes.length, resumes });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new resume pre-seeded with user's name & email
// @route   POST /api/resumes
// @access  Private
export const createResume = async (req, res, next) => {
  try {
    const { title, template } = req.body;

    // Freshers benefit from Education -> Skills -> Projects leading first
    const fresherOrder = [
      'summary',
      'education',
      'skills',
      'projects',
      'internships',
      'experience',
      'certifications',
      'achievements',
    ];

    const experiencedOrder = [
      'summary',
      'experience',
      'internships',
      'skills',
      'projects',
      'education',
      'certifications',
      'achievements',
    ];

    const selectedTemplate = template || 'fresher';

    const resume = await Resume.create({
      userId: req.user._id,
      title: title?.trim() || 'Untitled Resume',
      template: selectedTemplate,
      sectionOrder: selectedTemplate === 'experienced' ? experiencedOrder : fresherOrder,
      personalInfo: {
        fullName: req.user.name || '',
        email: req.user.email || '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        portfolio: '',
      },
    });

    res.status(201).json({ success: true, resume });
  } catch (error) {
    next(error);
  }
};

// @desc    Duplicate an existing resume
// @route   POST /api/resumes/:id/duplicate
// @access  Private
export const duplicateResume = async (req, res, next) => {
  try {
    const original = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!original) {
      throw new ApiError(404, 'Resume not found.');
    }

    const clonedData = original.toObject();
    delete clonedData._id;
    delete clonedData.createdAt;
    delete clonedData.updatedAt;
    clonedData.title = `${original.title} (Copy)`;

    const duplicate = await Resume.create(clonedData);
    res.status(201).json({ success: true, resume: duplicate });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a resume
// @route   DELETE /api/resumes/:id
// @access  Private
export const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      throw new ApiError(404, 'Resume not found.');
    }

    res.status(200).json({ success: true, id: req.params.id });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single resume by ID (verifies ownership)
// @route   GET /api/resumes/:id
// @access  Private
export const getResumeById = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      throw new ApiError(404, 'Resume not found.');
    }

    res.status(200).json({ success: true, resume });
  } catch (error) {
    next(error);
  }
};

// @desc    Update resume (used by debounced auto-save & manual save)
// @route   PUT /api/resumes/:id
// @access  Private
export const updateResume = async (req, res, next) => {
  try {
    // Allowlist updatable fields to prevent overwriting userId or _id
    const allowedFields = [
      'title',
      'personalInfo',
      'summary',
      'education',
      'skills',
      'projects',
      'experience',
      'internships',
      'certifications',
      'achievements',
      'sectionOrder',
      'template',
      'theme',
    ];

    const updates = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { $set: updates },
      { returnDocument: 'after', runValidators: true }
    );

    if (!resume) {
      throw new ApiError(404, 'Resume not found.');
    }

    res.status(200).json({ success: true, resume });
  } catch (error) {
    next(error);
  }
};
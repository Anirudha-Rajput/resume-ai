import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      default: 'Untitled Resume',
    },
    personalInfo: {
      fullName: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      portfolio: { type: String, default: '' },
    },
    summary: {
      type: String,
      default: '',
      maxlength: 1200,
    },
    education: [
      {
        id: String,
        college: String,
        degree: String,
        branch: String,
        scoreType: { type: String, enum: ['CGPA', 'Percentage'], default: 'CGPA' },
        score: String,
        startYear: String,
        endYear: String,
      },
    ],
    skills: {
      languages: { type: [String], default: [] },
      frameworks: { type: [String], default: [] },
      databases: { type: [String], default: [] },
      tools: { type: [String], default: [] },
    },
    projects: [
      {
        id: String,
        name: String,
        technologies: { type: [String], default: [] },
        bullets: { type: [String], default: [] },
        githubLink: String,
        liveLink: String,
      },
    ],
    experience: [
      {
        id: String,
        role: String,
        company: String,
        location: String,
        startDate: String,
        endDate: String,
        current: { type: Boolean, default: false },
        bullets: { type: [String], default: [] },
      },
    ],
    internships: [
      {
        id: String,
        role: String,
        company: String,
        location: String,
        startDate: String,
        endDate: String,
        bullets: { type: [String], default: [] },
      },
    ],
    certifications: [
      {
        id: String,
        name: String,
        issuer: String,
        date: String,
        credentialUrl: String,
      },
    ],
    achievements: {
      type: [String],
      default: [],
    },
    sectionOrder: {
      type: [String],
      default: [
        'summary',
        'education',
        'skills',
        'projects',
        'internships',
        'experience',
        'certifications',
        'achievements',
      ],
    },
    template: {
      type: String,
      enum: ['modern', 'minimal-ats', 'developer', 'fresher', 'experienced'],
      default: 'fresher',
    },
    theme: {
      primaryColor: { type: String, default: '#4F46E5' }, // Indigo-600
      fontFamily: { type: String, default: 'Inter' },
    },
    lastAtsScore: {
      type: Number,
      default: null,
    },
  },
  { timestamps: true }
);

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
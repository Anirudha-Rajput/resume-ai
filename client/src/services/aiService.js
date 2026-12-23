import api from './api';

export const aiService = {
  generateSummary: (payload) => api.post('/ai/professional-summary', payload).then((r) => r.data),
  generateProjectBullets: (payload) => api.post('/ai/project-description', payload).then((r) => r.data),
  runProjectAssistant: (payload) => api.post('/ai/project-assistant', payload).then((r) => r.data),
  improveText: (payload) => api.post('/ai/improve-text', payload).then((r) => r.data),
  suggestSkills: (payload) => api.post('/ai/skill-suggestions', payload).then((r) => r.data),
  getInterviewQuestions: (payload) => api.post('/ai/interview-questions', payload).then((r) => r.data),
};
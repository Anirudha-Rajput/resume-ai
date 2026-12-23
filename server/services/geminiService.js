import { getAI, GEMINI_MODEL } from '../config/gemini.js';
import ApiError from '../utils/ApiError.js';

const ANTI_HALLUCINATION_RULE = `
STRICT RULES:
- You are helping a college student or fresher write an honest, ATS-friendly resume.
- NEVER invent fake metrics, percentages, user counts, revenue, awards, companies, or dates.
- NEVER add technologies or frameworks that the user did not explicitly mention.
- Use strong, clear action verbs (Built, Implemented, Designed, Integrated, Optimized, Developed).
- Keep language concise, professional, and free of buzzword fluff.
- Respond ONLY with valid JSON matching the requested schema.
`;

async function callGeminiJSON(prompt) {
  if (!process.env.GEMINI_API_KEY) {
    throw new ApiError(500, 'Gemini API key is not configured on the server.');
  }

  try {
    // 2. Replace `ai.models.generateContent` with `getAI().models.generateContent` here
    const response = await getAI().models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        temperature: 0.3,
        responseMimeType: 'application/json',
      },
    });

    const rawText = response.text?.trim();
    if (!rawText) {
      throw new ApiError(502, 'Empty response received from AI service.');
    }

    return JSON.parse(rawText);
  } catch (error) {
    if (error instanceof ApiError) throw error;
    console.error('Gemini Service Error:', error.message);
    throw new ApiError(502, 'Failed to generate AI response. Please try again.');
  }
}
export async function generateProjectBullets({ name, technologies = [], rawDescription }) {
  const prompt = `
${ANTI_HALLUCINATION_RULE}

Convert the student's project details into 3 to 4 crisp, ATS-friendly resume bullet points.

Project Name: ${name || 'Academic Project'}
Technologies Used: ${technologies.join(', ') || 'Not specified'}
Student's Rough Notes: ${rawDescription}

Return JSON strictly in this format:
{
  "bullets": ["bullet 1", "bullet 2", "bullet 3"]
}
`;
  return callGeminiJSON(prompt);
}

export async function runProjectAssistant({
  problem,
  technologies,
  features,
  contribution,
  challenges,
}) {
  const prompt = `
${ANTI_HALLUCINATION_RULE}

Analyze this student's project answers and produce structured resume and interview prep material.

Problem Solved: ${problem}
Technologies Used: ${technologies}
Features Implemented: ${features}
Personal Contribution: ${contribution}
Challenges Solved: ${challenges}

Return JSON strictly in this format:
{
  "overview": "1-2 sentence project summary",
  "bullets": ["3-4 concise resume bullet points based ONLY on the input above"],
  "skills": ["list of technologies explicitly mentioned"],
  "keyContributions": ["1-2 short highlights of their specific role"],
  "interviewQuestions": ["3-4 realistic technical interview questions an interviewer might ask about this project"]
}
`;
  return callGeminiJSON(prompt);
}

export async function generateProfessionalSummary({ education = [], skills = {}, projects = [] }) {
  const eduText = education
    .map((e) => `${e.degree} ${e.branch} at ${e.college} (${e.score ? `${e.scoreType}: ${e.score}` : ''})`)
    .join('; ');

  const allSkills = [
    ...(skills.languages || []),
    ...(skills.frameworks || []),
    ...(skills.databases || []),
    ...(skills.tools || []),
  ].join(', ');

  const projText = projects
    .map((p) => `${p.name} (${(p.technologies || []).join(', ')})`)
    .join('; ');

  const prompt = `
${ANTI_HALLUCINATION_RULE}

Write a concise 2-3 sentence professional summary for a student/fresher resume using ONLY the facts below.

Education: ${eduText || 'Not provided'}
Skills: ${allSkills || 'Not provided'}
Projects: ${projText || 'Not provided'}

Return JSON strictly in this format:
{
  "summary": "2-3 sentence professional summary"
}
`;
  return callGeminiJSON(prompt);
}

export async function improveText({ text, context = 'resume bullet point' }) {
  const prompt = `
${ANTI_HALLUCINATION_RULE}

Rewrite the following ${context} to fix grammar, improve readability, and sound professional without changing the factual meaning or adding fake numbers.

Original Text: "${text}"

Return JSON strictly in this format:
{
  "improvedText": "polished version"
}
`;
  return callGeminiJSON(prompt);
}

export async function suggestSkills({ projects = [], existingSkills = [] }) {
  const projDetails = projects
    .map((p) => `${p.name}: ${(p.technologies || []).join(', ')} - ${(p.bullets || []).join(' ')}`)
    .join('\n');

  const prompt = `
${ANTI_HALLUCINATION_RULE}

Based ONLY on the projects described below, identify relevant technical skills or tools that are already mentioned or directly implied by those projects, excluding any already listed in existingSkills.

Projects:
${projDetails}

Existing Skills (exclude these): ${existingSkills.join(', ')}

Return JSON strictly in this format:
{
  "suggestedSkills": ["skill1", "skill2"]
}
`;
  return callGeminiJSON(prompt);
}

export async function generateInterviewQuestions({ projectName, technologies = [], bullets = [] }) {
  const prompt = `
${ANTI_HALLUCINATION_RULE}

Generate 5 realistic technical interview questions for a fresher based strictly on this project.

Project: ${projectName}
Technologies: ${technologies.join(', ')}
Details: ${bullets.join(' ')}

Return JSON strictly in this format:
{
  "questions": [
    { "question": "...", "focusArea": "Architecture | Backend | Frontend | Database | Problem Solving" }
  ]
}
`;
  return callGeminiJSON(prompt);
}


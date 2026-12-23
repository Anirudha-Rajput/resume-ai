export function calculateCompletion(resume) {
  if (!resume) return { percentage: 0, missing: [] };

  let score = 0;
  const missing = [];

  // 1. Personal Info (20%)
  const p = resume.personalInfo || {};
  if (p.fullName && p.email && p.phone) {
    score += 15;
  } else {
    missing.push('Add phone & contact details');
  }
  if (p.linkedin || p.github) {
    score += 5;
  } else {
    missing.push('Link GitHub or LinkedIn');
  }

  // 2. Professional Summary (15%)
  if (resume.summary && resume.summary.trim().length >= 40) {
    score += 15;
  } else {
    missing.push('Write a professional summary');
  }

  // 3. Education (20%)
  if (Array.isArray(resume.education) && resume.education.length > 0) {
    score += 20;
  } else {
    missing.push('Add your college degree');
  }

  // 4. Technical Skills (15%)
  const s = resume.skills || {};
  const totalSkills =
    (s.languages?.length || 0) +
    (s.frameworks?.length || 0) +
    (s.databases?.length || 0) +
    (s.tools?.length || 0);
  if (totalSkills >= 4) {
    score += 15;
  } else {
    missing.push('List at least 4 technical skills');
  }

  // 5. Projects (20% - heavily weighted for freshers)
  if (Array.isArray(resume.projects) && resume.projects.length > 0) {
    score += 20;
  } else {
    missing.push('Add 1–2 academic or personal projects');
  }

  // 6. Bonus / Supporting Proof: Internships, Experience, Certs, or Achievements (10%)
  const hasSupporting =
    (resume.internships?.length || 0) > 0 ||
    (resume.experience?.length || 0) > 0 ||
    (resume.certifications?.length || 0) > 0 ||
    (resume.achievements?.length || 0) > 0;

  if (hasSupporting) {
    score += 10;
  } else {
    missing.push('Add an internship, certification, or achievement');
  }

  return {
    percentage: Math.min(100, score),
    missing,
  };
}
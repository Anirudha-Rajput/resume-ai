import FresherResume from './FresherResume';
import MinimalAts from './MinimalATS';
import SoftwareDeveloper from './SoftwareDeveloper';
import ModernProfessional from './ModernProfessional';
import ExperiencedPro from './ExperiencedPro';

export default function ResumeRenderer({ resume }) {
  if (!resume) return null;

  const accentColor = resume.theme?.primaryColor || '#4F46E5';
  const fontFamily = resume.theme?.fontFamily || 'Inter, sans-serif';

  switch (resume.template) {
    case 'minimal-ats':
      return <MinimalAts resume={resume} accentColor={accentColor} fontFamily={fontFamily} />;
    case 'developer':
      return <SoftwareDeveloper resume={resume} accentColor={accentColor} fontFamily={fontFamily} />;
    case 'modern':
      return <ModernProfessional resume={resume} accentColor={accentColor} fontFamily={fontFamily} />;
    case 'experienced':
      return <ExperiencedPro resume={resume} accentColor={accentColor} fontFamily={fontFamily} />;
    case 'fresher':
    default:
      return <FresherResume resume={resume} accentColor={accentColor} fontFamily={fontFamily} />;
  }
}
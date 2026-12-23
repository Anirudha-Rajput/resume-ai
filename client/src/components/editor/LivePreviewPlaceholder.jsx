export default function LivePreviewPlaceholder({ resume }) {
  if (!resume) return null;
  const { personalInfo = {}, summary, education = [], skills = {}, projects = [], experience = [], internships = [], certifications = [], achievements = [], sectionOrder = [] } = resume;

  const renderSection = (key) => {
    switch (key) {
      case 'summary':
        return summary ? (
          <div key={key} className="space-y-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Summary</h3>
            <p className="text-[11px] text-zinc-700 leading-relaxed">{summary}</p>
          </div>
        ) : null;
      case 'education':
        return education.length > 0 ? (
          <div key={key} className="space-y-1.5">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Education</h3>
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between text-[11px]">
                <div>
                  <span className="font-bold text-zinc-900">{edu.college || 'College Name'}</span>
                  <span className="text-zinc-600"> — {edu.degree} {edu.branch}</span>
                </div>
                <span className="text-zinc-500">{edu.startYear}{edu.endYear ? `–${edu.endYear}` : ''} {edu.score ? `| ${edu.scoreType}: ${edu.score}` : ''}</span>
              </div>
            ))}
          </div>
        ) : null;
      case 'skills': {
        const hasSkills = Object.values(skills).some((arr) => arr?.length > 0);
        return hasSkills ? (
          <div key={key} className="space-y-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Technical Skills</h3>
            {skills.languages?.length > 0 && <p className="text-[11px]"><strong>Languages:</strong> {skills.languages.join(', ')}</p>}
            {skills.frameworks?.length > 0 && <p className="text-[11px]"><strong>Frameworks:</strong> {skills.frameworks.join(', ')}</p>}
            {skills.databases?.length > 0 && <p className="text-[11px]"><strong>Databases:</strong> {skills.databases.join(', ')}</p>}
            {skills.tools?.length > 0 && <p className="text-[11px]"><strong>Tools:</strong> {skills.tools.join(', ')}</p>}
          </div>
        ) : null;
      }
      case 'projects':
        return projects.length > 0 ? (
          <div key={key} className="space-y-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Projects</h3>
            {projects.map((p) => (
              <div key={p.id} className="space-y-0.5">
                <div className="flex justify-between text-[11px]">
                  <span className="font-bold text-zinc-900">{p.name || 'Project Title'}</span>
                  <span className="text-zinc-500">{(p.technologies || []).join(', ')}</span>
                </div>
                <ul className="list-disc pl-4 text-[11px] text-zinc-700 space-y-0.5">
                  {(p.bullets || []).filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'internships':
        return internships.length > 0 ? (
          <div key={key} className="space-y-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Internships</h3>
            {internships.map((item) => (
              <div key={item.id} className="space-y-0.5">
                <div className="flex justify-between text-[11px]">
                  <span className="font-bold text-zinc-900">{item.role} • {item.company}</span>
                  <span className="text-zinc-500">{item.startDate} – {item.endDate}</span>
                </div>
                <ul className="list-disc pl-4 text-[11px] text-zinc-700">
                  {(item.bullets || []).filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'experience':
        return experience.length > 0 ? (
          <div key={key} className="space-y-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Experience</h3>
            {experience.map((item) => (
              <div key={item.id} className="space-y-0.5">
                <div className="flex justify-between text-[11px]">
                  <span className="font-bold text-zinc-900">{item.role} • {item.company}</span>
                  <span className="text-zinc-500">{item.startDate} – {item.endDate}</span>
                </div>
                <ul className="list-disc pl-4 text-[11px] text-zinc-700">
                  {(item.bullets || []).filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : null;
      case 'certifications':
        return certifications.length > 0 ? (
          <div key={key} className="space-y-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Certifications</h3>
            {certifications.map((c) => (
              <p key={c.id} className="text-[11px] text-zinc-700">
                <span className="font-semibold text-zinc-900">{c.name}</span> — {c.issuer} ({c.date})
              </p>
            ))}
          </div>
        ) : null;
      case 'achievements':
        return achievements.filter(Boolean).length > 0 ? (
          <div key={key} className="space-y-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 border-b border-zinc-200 pb-0.5">Achievements</h3>
            <ul className="list-disc pl-4 text-[11px] text-zinc-700 space-y-0.5">
              {achievements.filter(Boolean).map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white w-full max-w-[794px] min-h-[1000px] mx-auto shadow-elevated border border-zinc-200 rounded-sm p-8 sm:p-10 space-y-4">
      <div className="border-b-2 border-indigo-600 pb-3">
        <h1 className="text-2xl font-extrabold text-zinc-900 tracking-tight">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-[11px] text-zinc-600 mt-1 flex flex-wrap gap-x-2">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>• {personalInfo.github}</span>}
        </p>
      </div>

      {sectionOrder.map((sec) => renderSection(sec))}
    </div>
  );
}
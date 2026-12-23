export function renderResumeSection(key, resume, styles) {
  const {
    summary,
    education = [],
    skills = {},
    projects = [],
    experience = [],
    internships = [],
    certifications = [],
    achievements = [],
  } = resume;

  const { headingClass, itemTitleClass, textClass, subtextClass, bulletClass } = styles;

  switch (key) {
    case 'summary':
      return summary?.trim() ? (
        <section key={key} className="space-y-1.5">
          <h3 className={headingClass}>Professional Summary</h3>
          <p className={textClass}>{summary}</p>
        </section>
      ) : null;

    case 'education':
      return education.length > 0 ? (
        <section key={key} className="space-y-2">
          <h3 className={headingClass}>Education</h3>
          {education.map((edu) => (
            <div key={edu.id} className="flex items-start justify-between gap-4">
              <div>
                <div className={itemTitleClass}>{edu.college || 'College Name'}</div>
                <div className={subtextClass}>
                  {[edu.degree, edu.branch].filter(Boolean).join(' in ')}
                  {edu.score ? ` • ${edu.scoreType}: ${edu.score}` : ''}
                </div>
              </div>
              <div className={`${subtextClass} whitespace-nowrap shrink-0`}>
                {edu.startYear}
                {edu.endYear ? ` – ${edu.endYear}` : ''}
              </div>
            </div>
          ))}
        </section>
      ) : null;

    case 'skills': {
      const hasSkills = Object.values(skills).some((arr) => arr?.length > 0);
      if (!hasSkills) return null;
      return (
        <section key={key} className="space-y-1">
          <h3 className={headingClass}>Technical Skills</h3>
          <div className={`${textClass} space-y-0.5`}>
            {skills.languages?.length > 0 && (
              <p>
                <span className="font-semibold">Languages:</span> {skills.languages.join(', ')}
              </p>
            )}
            {skills.frameworks?.length > 0 && (
              <p>
                <span className="font-semibold">Frameworks & Libraries:</span>{' '}
                {skills.frameworks.join(', ')}
              </p>
            )}
            {skills.databases?.length > 0 && (
              <p>
                <span className="font-semibold">Databases:</span> {skills.databases.join(', ')}
              </p>
            )}
            {skills.tools?.length > 0 && (
              <p>
                <span className="font-semibold">Developer Tools:</span> {skills.tools.join(', ')}
              </p>
            )}
          </div>
        </section>
      );
    }

    case 'projects':
      return projects.length > 0 ? (
        <section key={key} className="space-y-2">
          <h3 className={headingClass}>Projects</h3>
          {projects.map((p) => (
            <div key={p.id} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className={itemTitleClass}>{p.name || 'Project Title'}</span>
                  {p.technologies?.length > 0 && (
                    <span className={`${subtextClass} italic`}>
                      | {p.technologies.join(', ')}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  {p.githubLink && (
                    <a
                      href={p.githubLink.startsWith('http') ? p.githubLink : `https://${p.githubLink}`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline text-zinc-600"
                    >
                      GitHub
                    </a>
                  )}
                  {p.liveLink && (
                    <a
                      href={p.liveLink.startsWith('http') ? p.liveLink : `https://${p.liveLink}`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline text-zinc-600"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
              {p.bullets?.filter(Boolean).length > 0 && (
                <ul className={bulletClass}>
                  {p.bullets.filter(Boolean).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ) : null;

    case 'internships':
      return internships.length > 0 ? (
        <section key={key} className="space-y-2">
          <h3 className={headingClass}>Internships</h3>
          {internships.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className={itemTitleClass}>{item.role || 'Intern Role'}</span>
                  {item.company && <span className={subtextClass}> — {item.company}</span>}
                </div>
                <span className={`${subtextClass} whitespace-nowrap shrink-0`}>
                  {item.startDate}
                  {item.endDate ? ` – ${item.endDate}` : ''}
                </span>
              </div>
              {item.bullets?.filter(Boolean).length > 0 && (
                <ul className={bulletClass}>
                  {item.bullets.filter(Boolean).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ) : null;

    case 'experience':
      return experience.length > 0 ? (
        <section key={key} className="space-y-2">
          <h3 className={headingClass}>Work Experience</h3>
          {experience.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className={itemTitleClass}>{item.role || 'Job Title'}</span>
                  {item.company && <span className={subtextClass}> — {item.company}</span>}
                </div>
                <span className={`${subtextClass} whitespace-nowrap shrink-0`}>
                  {item.startDate}
                  {item.endDate ? ` – ${item.endDate}` : ''}
                </span>
              </div>
              {item.bullets?.filter(Boolean).length > 0 && (
                <ul className={bulletClass}>
                  {item.bullets.filter(Boolean).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ) : null;

    case 'certifications':
      return certifications.length > 0 ? (
        <section key={key} className="space-y-1">
          <h3 className={headingClass}>Certifications</h3>
          {certifications.map((c) => (
            <p key={c.id} className={textClass}>
              <span className="font-semibold">{c.name}</span>
              {c.issuer ? ` — ${c.issuer}` : ''}
              {c.date ? ` (${c.date})` : ''}
            </p>
          ))}
        </section>
      ) : null;

    case 'achievements':
      return achievements.filter(Boolean).length > 0 ? (
        <section key={key} className="space-y-1">
          <h3 className={headingClass}>Achievements</h3>
          <ul className={bulletClass}>
            {achievements.filter(Boolean).map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      ) : null;

    default:
      return null;
  }
}
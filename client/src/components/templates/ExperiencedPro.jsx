import { renderResumeSection } from './SectionHelpers';

export default function ExperiencedPro({ resume, accentColor, fontFamily }) {
  const { personalInfo = {}, sectionOrder = [] } = resume;

  const styles = {
    headingClass:
      'text-[11px] font-bold uppercase tracking-wider text-zinc-900 bg-zinc-100 px-2 py-0.5 rounded-sm',
    itemTitleClass: 'text-[11px] font-bold text-zinc-900',
    textClass: 'text-[11px] text-zinc-700 leading-relaxed',
    subtextClass: 'text-[10.5px] text-zinc-500',
    bulletClass: 'list-disc pl-4 text-[11px] text-zinc-700 space-y-0.5 leading-snug',
  };

  return (
    <div
      className="bg-white w-full max-w-[794px] min-h-[1040px] mx-auto shadow-elevated border border-zinc-200 p-9 space-y-4"
      style={{ fontFamily }}
    >
      <header
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b-2"
        style={{ borderColor: accentColor }}
      >
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-900 tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          {personalInfo.location && (
            <p className="text-[11px] text-zinc-500">{personalInfo.location}</p>
          )}
        </div>
        <div className="text-[10.5px] text-zinc-600 sm:text-right space-y-0.5">
          {personalInfo.email && <p>{personalInfo.email}</p>}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
          {(personalInfo.linkedin || personalInfo.github) && (
            <p>{[personalInfo.linkedin, personalInfo.github].filter(Boolean).join(' • ')}</p>
          )}
        </div>
      </header>

      <div className="space-y-4">
        {sectionOrder.map((key) => renderResumeSection(key, resume, styles))}
      </div>
    </div>
  );
}
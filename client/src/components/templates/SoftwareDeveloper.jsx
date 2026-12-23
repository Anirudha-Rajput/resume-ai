import { renderResumeSection } from './SectionHelpers';

export default function SoftwareDeveloper({ resume, accentColor, fontFamily }) {
  const { personalInfo = {}, sectionOrder = [] } = resume;

  const styles = {
    headingClass:
      'text-[11px] font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-0.5',
    itemTitleClass: 'text-[11px] font-bold text-zinc-900',
    textClass: 'text-[11px] text-zinc-700 leading-relaxed',
    subtextClass: 'text-[10px] font-mono text-zinc-500',
    bulletClass: 'list-disc pl-4 text-[11px] text-zinc-700 space-y-0.5 leading-snug',
  };

  return (
    <div
      className="bg-white w-full max-w-[794px] min-h-[1040px] mx-auto shadow-elevated border border-zinc-200 p-9 space-y-4"
      style={{ fontFamily }}
    >
      <header className="pl-4 border-l-4 space-y-1" style={{ borderColor: accentColor }}>
        <h1 className="text-2xl font-extrabold text-zinc-900">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] font-mono text-zinc-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.github && <span>{personalInfo.github}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.portfolio && <span>{personalInfo.portfolio}</span>}
        </div>
      </header>

      <div className="space-y-4">
        {sectionOrder.map((key) => renderResumeSection(key, resume, styles))}
      </div>
    </div>
  );
}
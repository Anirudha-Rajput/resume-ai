import { renderResumeSection } from './SectionHelpers';

export default function ModernProfessional({ resume, accentColor, fontFamily }) {
  const { personalInfo = {}, sectionOrder = [] } = resume;

  const styles = {
    headingClass:
      'text-[11px] font-bold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-200 pb-0.5',
    itemTitleClass: 'text-[11px] font-bold text-zinc-900',
    textClass: 'text-[11px] text-zinc-700 leading-relaxed',
    subtextClass: 'text-[10.5px] text-zinc-500',
    bulletClass: 'list-disc pl-4 text-[11px] text-zinc-700 space-y-0.5 leading-snug',
  };

  return (
    <div
      className="bg-white w-full max-w-[794px] min-h-[1040px] mx-auto shadow-elevated border border-zinc-200 overflow-hidden"
      style={{ fontFamily }}
    >
      <header
        className="px-9 py-6 text-white space-y-1.5"
        style={{ backgroundColor: accentColor }}
      >
        <h1 className="text-2xl font-extrabold tracking-tight">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-[10.5px] text-white/90 flex flex-wrap gap-x-2">
          {[
            personalInfo.email,
            personalInfo.phone,
            personalInfo.location,
            personalInfo.linkedin,
            personalInfo.github,
          ]
            .filter(Boolean)
            .join('  |  ')}
        </p>
      </header>

      <div className="p-9 pt-6 space-y-4">
        {sectionOrder.map((key) => renderResumeSection(key, resume, styles))}
      </div>
    </div>
  );
}
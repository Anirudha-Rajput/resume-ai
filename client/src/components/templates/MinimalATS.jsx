import { renderResumeSection } from './SectionHelpers';

export default function MinimalATS({ resume, fontFamily }) {
  const { personalInfo = {}, sectionOrder = [] } = resume;

  const styles = {
    headingClass:
      'text-[11px] font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-900 pb-0.5',
    itemTitleClass: 'text-[11px] font-bold text-zinc-900',
    textClass: 'text-[11px] text-zinc-800 leading-relaxed',
    subtextClass: 'text-[10.5px] text-zinc-600',
    bulletClass: 'list-disc pl-4 text-[11px] text-zinc-800 space-y-0.5 leading-snug',
  };

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
  ].filter(Boolean);

  return (
    <div
      className="bg-white w-full max-w-[794px] min-h-[1040px] mx-auto shadow-elevated border border-zinc-200 p-9 space-y-4"
      style={{ fontFamily }}
    >
      <header className="text-center pb-2.5 border-b border-zinc-300">
        <h1 className="text-2xl font-bold text-zinc-900 tracking-wide uppercase">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {contactItems.length > 0 && (
          <p className="text-[10.5px] text-zinc-700 mt-1">{contactItems.join(' | ')}</p>
        )}
      </header>

      <div className="space-y-3.5">
        {sectionOrder.map((key) => renderResumeSection(key, resume, styles))}
      </div>
    </div>
  );
}
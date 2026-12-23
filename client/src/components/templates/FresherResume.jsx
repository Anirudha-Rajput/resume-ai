import { renderResumeSection } from './SectionHelpers';

export default function FresherResume({ resume, accentColor, fontFamily }) {
  const { personalInfo = {}, sectionOrder = [] } = resume;

  const styles = {
    headingClass:
      'text-[11px] font-bold uppercase tracking-wider border-b pb-0.5 mb-1',
    itemTitleClass: 'text-[11px] font-bold text-zinc-900',
    textClass: 'text-[11px] text-zinc-700 leading-relaxed',
    subtextClass: 'text-[10.5px] text-zinc-500',
    bulletClass: 'list-disc pl-4 text-[11px] text-zinc-700 space-y-0.5 leading-snug',
  };

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.portfolio,
  ].filter(Boolean);

  return (
    <div
      className="bg-white w-full max-w-[794px] min-h-[1040px] mx-auto shadow-elevated border border-zinc-200 p-9 space-y-4"
      style={{ fontFamily }}
    >
      <header className="pb-3 border-b-2" style={{ borderColor: accentColor }}>
        <h1 className="text-2xl font-extrabold text-zinc-900 tracking-tight">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {contactItems.length > 0 && (
          <p className="text-[10.5px] text-zinc-600 mt-1 flex flex-wrap gap-x-2 gap-y-0.5">
            {contactItems.join('  •  ')}
          </p>
        )}
      </header>

      <div className="space-y-4">
        {sectionOrder.map((key) => {
          const el = renderResumeSection(key, resume, styles);
          if (!el) return null;
          return (
            <div key={key} style={{ '--tw-border-opacity': 1 }}>
              {renderResumeSection(key, resume, {
                ...styles,
                headingClass: `${styles.headingClass} text-zinc-900`,
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
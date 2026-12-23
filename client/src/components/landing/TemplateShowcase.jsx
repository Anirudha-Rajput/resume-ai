import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'fresher',
    name: 'Fresher Resume',
    tag: 'Best for Students',
    accent: 'border-indigo-600 text-indigo-700',
    headerAlign: 'text-left',
    description:
      'Places Education, Technical Skills, and Academic Projects front and center—ideal when you have zero full-time experience.',
    sectionOrder: ['Education', 'Technical Skills', 'Academic Projects', 'Certifications'],
  },
  {
    id: 'minimal-ats',
    name: 'Minimal ATS-Friendly',
    tag: 'Highest Parse Rate',
    accent: 'border-zinc-900 text-zinc-900',
    headerAlign: 'text-center',
    description:
      'Single-column, high-contrast typography engineered to pass strict enterprise Applicant Tracking Systems cleanly.',
    sectionOrder: ['Summary', 'Education', 'Skills', 'Projects', 'Internships'],
  },
  {
    id: 'developer',
    name: 'Software Developer',
    tag: 'Tech & SDE Roles',
    accent: 'border-emerald-600 text-emerald-700',
    headerAlign: 'text-left',
    description:
      'Highlights GitHub links, live deployments, tech stacks per project, and categorized languages/frameworks.',
    sectionOrder: ['Technical Skills', 'Projects (with Links)', 'Internships', 'Education'],
  },
  {
    id: 'modern',
    name: 'Modern Professional',
    tag: 'Balanced & Clean',
    accent: 'border-violet-600 text-violet-700',
    headerAlign: 'text-left',
    description:
      'Refined accent borders and subtle visual hierarchy for product, analyst, and startup generalist roles.',
    sectionOrder: ['Professional Summary', 'Experience & Internships', 'Projects', 'Education'],
  },
  {
    id: 'experienced',
    name: 'Experienced Professional',
    tag: '1–4+ Yrs Experience',
    accent: 'border-sky-600 text-sky-700',
    headerAlign: 'text-left',
    description:
      'Prioritizes work history and measurable impact first, moving education cleanly toward the bottom.',
    sectionOrder: ['Professional Summary', 'Work Experience', 'Skills', 'Education'],
  },
];

export default function TemplateShowcase() {
  const [selected, setSelected] = useState(TEMPLATES[0]);

  return (
    <section id="templates" className="py-20 lg:py-28 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            ATS-Tested Templates
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            5 purpose-built templates you can customize live
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            Switch templates anytime without re-typing a single word. Customize accent colors, typography, and section order in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Template Selector Tabs */}
          <div className="lg:col-span-5 space-y-2.5">
            {TEMPLATES.map((tpl) => {
              const isActive = selected.id === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelected(tpl)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    isActive
                      ? 'bg-white border-indigo-600 shadow-soft ring-1 ring-indigo-600/20'
                      : 'bg-white/60 border-zinc-200 hover:bg-white hover:border-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-zinc-900">{tpl.name}</span>
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-indigo-50 text-indigo-700' : 'bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      {tpl.tag}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">{tpl.description}</p>
                </button>
              );
            })}
          </div>

          {/* Live Mini-Sheet Preview */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 shadow-elevated p-6 sm:p-8">
            <div className="border border-zinc-200 rounded-lg p-6 sm:p-8 bg-white space-y-5">
              {/* Mock Resume Header */}
              <div className={`pb-4 border-b-2 ${selected.accent} ${selected.headerAlign}`}>
                <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">
                  Aarav Sharma
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  B.Tech Computer Science • aarav.sharma@email.com • github.com/aaravdev • linkedin.com/in/aarav
                </p>
              </div>

              {/* Dynamic Section Order Preview */}
              <div className="space-y-4">
                {selected.sectionOrder.map((secName) => (
                  <div key={secName} className="space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-100 pb-1">
                      {secName}
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="h-2.5 bg-zinc-200 rounded w-3/4" />
                      <div className="h-2 bg-zinc-100 rounded w-full" />
                      <div className="h-2 bg-zinc-100 rounded w-5/6" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Includes font picker, color customizer & instant PDF export</span>
              </div>
              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Use {selected.name}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
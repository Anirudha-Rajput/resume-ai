import { PenLine, Sparkles, Download } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: PenLine,
    title: 'Enter your academic & project basics',
    description:
      'Add your degree, CGPA, technical skills, and rough notes on the projects or internships you have built.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Refine & tailor with Gemini AI',
    description:
      'Use inline AI buttons to polish project bullets, generate a tailored summary, and match keywords from your target job description.',
  },
  {
    step: '03',
    icon: Download,
    title: 'Check ATS score & export PDF',
    description:
      'Run the built-in ATS analyzer, pick a clean template, reorder sections so your strengths lead, and download a crisp PDF.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-white border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Simple 3-Step Workflow
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            From blank screen to interview-ready in 10 minutes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="relative p-6 rounded-2xl bg-zinc-50 border border-zinc-200/80">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-indigo-600 shadow-soft">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-zinc-200">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
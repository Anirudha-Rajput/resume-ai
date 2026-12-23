import {
  Sparkles,
  MessageSquareCode,
  FileSearch,
  Target,
  LayoutTemplate,
  ShieldAlert,
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI Project Bullet Generator',
    description:
      'Describe your college or hackathon project in plain English. Gemini converts it into concise, action-verb resume bullets.',
    badge: 'Core AI',
  },
  {
    icon: MessageSquareCode,
    title: 'Project Understanding Wizard',
    description:
      'Not sure what to write? Answer 5 guided questions about your project and get bullets, skills, and likely interview questions.',
    badge: 'Fresher Favorite',
  },
  {
    icon: FileSearch,
    title: 'Instant ATS Resume Checker',
    description:
      'Audit section completeness, formatting structure, action verbs, and readability with a clear score and actionable fixes.',
    badge: 'ATS Ready',
  },
  {
    icon: Target,
    title: 'Job Description Matcher',
    description:
      'Paste any internship or entry-level job description to spot matching skills, missing keywords, and tailoring suggestions.',
    badge: 'Smart Match',
  },
  {
    icon: LayoutTemplate,
    title: '5 Clean Recruiter Templates',
    description:
      'Switch between Minimal ATS, Software Developer, Fresher, Modern, and Experienced layouts with live font & color controls.',
    badge: 'Live Preview',
  },
  {
    icon: ShieldAlert,
    title: 'Zero Fake Metrics Guarantee',
    description:
      'Our AI prompts strictly forbid inventing fake percentages, company names, or tools—keeping your resume 100% honest in interviews.',
    badge: 'Authentic',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-zinc-50 border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Everything You Need
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            Designed around how freshers actually get hired
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            No blank-page anxiety, no bloated templates, and no fabricated buzzwords. Just clean engineering tools that showcase your real potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group bg-white rounded-2xl border border-zinc-200/90 p-6 shadow-soft hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                    {item.badge}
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
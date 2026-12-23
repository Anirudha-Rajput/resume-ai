import { Link } from 'react-router-dom';
import { MessageSquareCode, FileSearch, Target, ArrowUpRight } from 'lucide-react';

const tools = [
  {
    title: 'AI Project Understanding Assistant',
    description: 'Answer 5 simple questions to turn any college project into strong resume bullets & interview Q&As.',
    to: '/dashboard',
    badge: 'Inside Editor',
    icon: MessageSquareCode,
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'ATS Resume Checker',
    description: 'Scan your resume structure, keywords, and formatting to get an instant ATS readiness score.',
    to: '/ats-checker',
    badge: 'Audit Tool',
    icon: FileSearch,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Job Description Analyzer',
    description: 'Paste a target internship or fresher JD to find missing keywords and matching skills.',
    to: '/job-matcher',
    badge: 'Keyword Gap',
    icon: Target,
    color: 'bg-violet-50 text-violet-600',
  },
];

export default function QuickAITools() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-zinc-900">AI Career Toolkit</h2>
          <p className="text-xs text-zinc-500">
            Powered by Google Gemini to optimize every section of your application
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.title}
              to={tool.to}
              className="group bg-white rounded-2xl border border-zinc-200/90 p-5 shadow-soft hover:border-indigo-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${tool.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors flex items-center justify-between">
                  {tool.title}
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-indigo-600" />
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{tool.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
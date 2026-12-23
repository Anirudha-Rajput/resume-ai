import { Link } from 'react-router-dom';
import { FileText, Edit3, Copy, Trash2, Clock } from 'lucide-react';
import { calculateCompletion } from '../../utils/calculateCompletion';

const TEMPLATE_LABELS = {
  fresher: 'Fresher Resume',
  'minimal-ats': 'Minimal ATS',
  developer: 'Software Developer',
  modern: 'Modern Pro',
  experienced: 'Experienced Pro',
};

export default function ResumeCard({ resume, onDuplicate, onDelete }) {
  const { percentage } = calculateCompletion(resume);

  const formattedDate = new Date(resume.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="group bg-white rounded-2xl border border-zinc-200/90 p-5 shadow-soft hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between space-y-5">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 line-clamp-1">{resume.title}</h3>
              <span className="inline-block mt-0.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                {TEMPLATE_LABELS[resume.template] || 'Fresher Resume'}
              </span>
            </div>
          </div>

          {resume.lastAtsScore !== null && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              ATS {resume.lastAtsScore}%
            </span>
          )}
        </div>

        {/* Completion Progress Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500 font-medium">Completion</span>
            <span className="font-semibold text-zinc-800">{percentage}%</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                percentage >= 80
                  ? 'bg-emerald-500'
                  : percentage >= 45
                  ? 'bg-indigo-600'
                  : 'bg-amber-500'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
          <Clock className="w-3 h-3" />
          {formattedDate}
        </span>

        <div className="flex items-center gap-1">
          <Link
            to={`/editor/${resume._id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-zinc-900 hover:bg-indigo-600 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDuplicate(resume._id)}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
            title="Duplicate Resume"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(resume._id)}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Delete Resume"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
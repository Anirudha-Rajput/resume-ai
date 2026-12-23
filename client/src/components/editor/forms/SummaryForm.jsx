import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Sparkles, Loader2 } from 'lucide-react';
import { updateResumeField } from '../../../features/resume/resumeSlice';
import { aiService } from '../../../services/aiService';

export default function SummaryForm() {
  const dispatch = useDispatch();
  const resume = useSelector((state) => state.resume.currentResume);
  const summary = resume?.summary || '';
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await aiService.generateSummary({
        education: resume.education || [],
        skills: resume.skills || {},
        projects: resume.projects || [],
      });
      if (data.summary) {
        dispatch(updateResumeField({ field: 'summary', value: data.summary }));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to generate summary.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-semibold text-zinc-700">
          Professional Summary (2–3 concise sentences)
        </label>
        <button
          type="button"
          disabled={loading}
          onClick={handleGenerate}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 disabled:opacity-60 transition-colors"
        >
          {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
          {loading ? 'Generating...' : 'Generate with AI'}
        </button>
      </div>
      <textarea
        rows={4}
        value={summary}
        onChange={(e) => dispatch(updateResumeField({ field: 'summary', value: e.target.value }))}
        placeholder="Fill in your Education, Skills, and Projects first, then click Generate with AI..."
        className="w-full px-3 py-2.5 text-xs rounded-xl border border-zinc-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 outline-none resize-none leading-relaxed"
      />
      <p className="text-[11px] text-zinc-400 text-right">{summary.length} / 1200 chars</p>
    </div>
  );
}
import { useState } from 'react';
import { X, Sparkles, Loader2, CheckCircle2 } from 'lucide-react';
import { aiService } from '../../../services/aiService';

export default function ProjectAssistantModal({ isOpen, onClose, onApplyBullets }) {
  const [form, setForm] = useState({
    problem: '',
    technologies: '',
    features: '',
    contribution: '',
    challenges: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await aiService.runProjectAssistant(form);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not generate project insights.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/40 backdrop-blur-xs p-4">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 shadow-elevated p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-zinc-900">AI Project Understanding Assistant</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100">
            <X className="w-4 h-4" />
          </button>
        </div>

        {!result ? (
          <form onSubmit={handleGenerate} className="space-y-3.5">
            {error && <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg">{error}</p>}
            {[
              { key: 'problem', label: '1. What problem does your project solve?', placeholder: 'Students struggled to track college club events in one place...', req: true },
              { key: 'technologies', label: '2. Which technologies did you use?', placeholder: 'React, Node.js, Express, MongoDB, Tailwind CSS', req: true },
              { key: 'features', label: '3. What features did you implement?', placeholder: 'JWT login, event registration, admin dashboard...' },
              { key: 'contribution', label: '4. What was your specific contribution?', placeholder: 'Built backend REST APIs and frontend event feed...' },
              { key: 'challenges', label: '5. What challenges did you solve?', placeholder: 'Fixed duplicate registrations and protected admin routes...' },
            ].map((q) => (
              <div key={q.key}>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">{q.label}</label>
                <textarea
                  rows={2}
                  required={q.req}
                  value={form[q.key]}
                  onChange={(e) => setForm({ ...form, [q.key]: e.target.value })}
                  placeholder={q.placeholder}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:border-indigo-600 outline-none resize-none"
                />
              </div>
            ))}

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-semibold text-zinc-600 rounded-xl hover:bg-zinc-100">
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                {loading ? 'Analyzing...' : 'Generate Insights'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-100 space-y-1">
              <div className="font-bold text-indigo-900">Project Overview</div>
              <p className="text-indigo-800">{result.overview}</p>
            </div>

            <div className="space-y-1.5">
              <div className="font-bold text-zinc-900">Resume Bullet Points</div>
              <ul className="list-disc pl-4 space-y-1 text-zinc-700">
                {(result.bullets || []).map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>

            {result.interviewQuestions?.length > 0 && (
              <div className="space-y-1.5">
                <div className="font-bold text-zinc-900">Potential Interview Questions</div>
                <ul className="list-disc pl-4 space-y-1 text-zinc-600">
                  {result.interviewQuestions.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>
            )}

            <div className="flex justify-between pt-3 border-t border-zinc-100">
              <button onClick={() => setResult(null)} className="text-xs font-semibold text-zinc-500 hover:text-zinc-800">
                Edit Answers
              </button>
              <button
                onClick={() => {
                  onApplyBullets(result.bullets || []);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Insert Bullets into Project
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
import { Plus, Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';

export default function EducationForm() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.resume.currentResume?.education || []);

  const addEntry = () => {
    dispatch(
      updateResumeField({
        field: 'education',
        value: [
          ...items,
          {
            id: crypto.randomUUID(),
            college: '',
            degree: '',
            branch: '',
            scoreType: 'CGPA',
            score: '',
            startYear: '',
            endYear: '',
          },
        ],
      })
    );
  };

  const updateEntry = (id, key, val) => {
    dispatch(
      updateResumeField({
        field: 'education',
        value: items.map((item) => (item.id === id ? { ...item, [key]: val } : item)),
      })
    );
  };

  const removeEntry = (id) => {
    dispatch(
      updateResumeField({
        field: 'education',
        value: items.filter((item) => item.id !== id),
      })
    );
  };

  return (
    <div className="space-y-3">
      {items.map((edu, index) => (
        <div key={edu.id} className="p-3.5 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-600">Education #{index + 1}</span>
            <button
              type="button"
              onClick={() => removeEntry(edu.id)}
              className="p-1 text-zinc-400 hover:text-red-600 rounded"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              placeholder="College / University"
              value={edu.college}
              onChange={(e) => updateEntry(edu.id, 'college', e.target.value)}
              className="sm:col-span-2 px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
            />
            <input
              placeholder="Degree (e.g., B.Tech)"
              value={edu.degree}
              onChange={(e) => updateEntry(edu.id, 'degree', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
            />
            <input
              placeholder="Branch (e.g., CSE)"
              value={edu.branch}
              onChange={(e) => updateEntry(edu.id, 'branch', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
            />
            <div className="flex gap-2">
              <select
                value={edu.scoreType}
                onChange={(e) => updateEntry(edu.id, 'scoreType', e.target.value)}
                className="px-2 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
              >
                <option value="CGPA">CGPA</option>
                <option value="Percentage">%</option>
              </select>
              <input
                placeholder="e.g., 8.4"
                value={edu.score}
                onChange={(e) => updateEntry(edu.id, 'score', e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
              />
            </div>
            <div className="flex gap-2">
              <input
                placeholder="Start (2023)"
                value={edu.startYear}
                onChange={(e) => updateEntry(edu.id, 'startYear', e.target.value)}
                className="w-1/2 px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
              />
              <input
                placeholder="End (2027)"
                value={edu.endYear}
                onChange={(e) => updateEntry(edu.id, 'endYear', e.target.value)}
                className="w-1/2 px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addEntry}
        className="w-full py-2 rounded-xl border border-dashed border-zinc-300 text-xs font-semibold text-zinc-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Education
      </button>
    </div>
  );
}
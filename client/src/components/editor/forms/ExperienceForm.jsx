import { Plus, Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';

export default function ExperienceForm() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.resume.currentResume?.experience || []);

  const addItem = () => {
    dispatch(
      updateResumeField({
        field: 'experience',
        value: [
          ...items,
          {
            id: crypto.randomUUID(),
            role: '',
            company: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            bullets: [''],
          },
        ],
      })
    );
  };

  const updateItem = (id, key, val) => {
    dispatch(
      updateResumeField({
        field: 'experience',
        value: items.map((e) => (e.id === id ? { ...e, [key]: val } : e)),
      })
    );
  };

  const removeItem = (id) => {
    dispatch(
      updateResumeField({
        field: 'experience',
        value: items.filter((e) => e.id !== id),
      })
    );
  };

  return (
    <div className="space-y-3">
      {items.map((exp, idx) => (
        <div key={exp.id} className="p-3.5 bg-zinc-50 border border-zinc-200 rounded-xl space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-600">Experience #{idx + 1}</span>
            <button onClick={() => removeItem(exp.id)} className="p-1 text-zinc-400 hover:text-red-600">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              placeholder="Role (e.g., Software Engineer)"
              value={exp.role}
              onChange={(e) => updateItem(exp.id, 'role', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
            <input
              placeholder="Company"
              value={exp.company}
              onChange={(e) => updateItem(exp.id, 'company', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
            <input
              placeholder="Start Date (e.g., Jun 2025)"
              value={exp.startDate}
              onChange={(e) => updateItem(exp.id, 'startDate', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
            <input
              placeholder="End Date (or Present)"
              value={exp.endDate}
              onChange={(e) => updateItem(exp.id, 'endDate', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
          </div>
          <textarea
            rows={3}
            placeholder="Key responsibilities & outcomes (one bullet per line)"
            value={(exp.bullets || []).join('\n')}
            onChange={(e) => updateItem(exp.id, 'bullets', e.target.value.split('\n'))}
            className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none resize-none"
          />
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full py-2 rounded-xl border border-dashed border-zinc-300 text-xs font-semibold text-zinc-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Work Experience
      </button>
    </div>
  );
}
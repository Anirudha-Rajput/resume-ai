import { Plus, Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';

export default function InternshipsForm() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.resume.currentResume?.internships || []);

  const addItem = () => {
    dispatch(
      updateResumeField({
        field: 'internships',
        value: [
          ...items,
          { id: crypto.randomUUID(), role: '', company: '', location: '', startDate: '', endDate: '', bullets: [''] },
        ],
      })
    );
  };

  const updateItem = (id, key, val) => {
    dispatch(
      updateResumeField({
        field: 'internships',
        value: items.map((e) => (e.id === id ? { ...e, [key]: val } : e)),
      })
    );
  };

  const removeItem = (id) => {
    dispatch(
      updateResumeField({
        field: 'internships',
        value: items.filter((e) => e.id !== id),
      })
    );
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.id} className="p-3.5 bg-zinc-50 border border-zinc-200 rounded-xl space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-600">Internship #{idx + 1}</span>
            <button onClick={() => removeItem(item.id)} className="p-1 text-zinc-400 hover:text-red-600">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              placeholder="Role (e.g., Frontend Intern)"
              value={item.role}
              onChange={(e) => updateItem(item.id, 'role', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
            <input
              placeholder="Organization"
              value={item.company}
              onChange={(e) => updateItem(item.id, 'company', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
            <input
              placeholder="Start Date"
              value={item.startDate}
              onChange={(e) => updateItem(item.id, 'startDate', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
            <input
              placeholder="End Date"
              value={item.endDate}
              onChange={(e) => updateItem(item.id, 'endDate', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
          </div>
          <textarea
            rows={3}
            placeholder="What you worked on (one bullet per line)"
            value={(item.bullets || []).join('\n')}
            onChange={(e) => updateItem(item.id, 'bullets', e.target.value.split('\n'))}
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
        Add Internship
      </button>
    </div>
  );
}
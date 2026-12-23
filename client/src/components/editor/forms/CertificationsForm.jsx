import { Plus, Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';

export default function CertificationsForm() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.resume.currentResume?.certifications || []);

  const addItem = () => {
    dispatch(
      updateResumeField({
        field: 'certifications',
        value: [...items, { id: crypto.randomUUID(), name: '', issuer: '', date: '', credentialUrl: '' }],
      })
    );
  };

  const updateItem = (id, key, val) => {
    dispatch(
      updateResumeField({
        field: 'certifications',
        value: items.map((c) => (c.id === id ? { ...c, [key]: val } : c)),
      })
    );
  };

  const removeItem = (id) => {
    dispatch(
      updateResumeField({
        field: 'certifications',
        value: items.filter((c) => c.id !== id),
      })
    );
  };

  return (
    <div className="space-y-3">
      {items.map((cert, idx) => (
        <div key={cert.id} className="p-3 bg-zinc-50 border border-zinc-200 rounded-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-600">Certification #{idx + 1}</span>
            <button onClick={() => removeItem(cert.id)} className="p-1 text-zinc-400 hover:text-red-600">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <input
            placeholder="Certification Title (e.g., AWS Cloud Practitioner)"
            value={cert.name}
            onChange={(e) => updateItem(cert.id, 'name', e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              placeholder="Issuer (e.g., Coursera)"
              value={cert.issuer}
              onChange={(e) => updateItem(cert.id, 'issuer', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
            <input
              placeholder="Year / Date"
              value={cert.date}
              onChange={(e) => updateItem(cert.id, 'date', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full py-2 rounded-xl border border-dashed border-zinc-300 text-xs font-semibold text-zinc-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Certification
      </button>
    </div>
  );
}
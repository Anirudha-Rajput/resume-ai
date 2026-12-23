import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';

export default function PersonalInfoForm() {
  const dispatch = useDispatch();
  const info = useSelector((state) => state.resume.currentResume?.personalInfo || {});

  const handleChange = (field, value) => {
    dispatch(
      updateResumeField({
        field: 'personalInfo',
        value: { ...info, [field]: value },
      })
    );
  };

  const fields = [
    { key: 'fullName', label: 'Full Name', placeholder: 'Aarav Sharma', type: 'text' },
    { key: 'email', label: 'Email', placeholder: 'aarav@college.edu', type: 'email' },
    { key: 'phone', label: 'Phone', placeholder: '+91 98765 43210', type: 'tel' },
    { key: 'location', label: 'Location', placeholder: 'Bhopal, India', type: 'text' },
    { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'linkedin.com/in/aarav', type: 'text' },
    { key: 'github', label: 'GitHub URL', placeholder: 'github.com/aaravdev', type: 'text' },
    { key: 'portfolio', label: 'Portfolio URL', placeholder: 'aarav.dev', type: 'text', span: true },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      {fields.map((f) => (
        <div key={f.key} className={f.span ? 'sm:col-span-2' : ''}>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            {f.label}
          </label>
          <input
            type={f.type}
            value={info[f.key] || ''}
            onChange={(e) => handleChange(f.key, e.target.value)}
            placeholder={f.placeholder}
            className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 outline-none"
          />
        </div>
      ))}
    </div>
  );
}
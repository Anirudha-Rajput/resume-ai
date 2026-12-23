import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';

const CATEGORIES = [
  { key: 'languages', label: 'Programming Languages', placeholder: 'JavaScript, Python, Java, C++' },
  { key: 'frameworks', label: 'Frameworks & Libraries', placeholder: 'React, Express.js, Tailwind CSS, Node.js' },
  { key: 'databases', label: 'Databases', placeholder: 'MongoDB, MySQL, PostgreSQL' },
  { key: 'tools', label: 'Developer Tools', placeholder: 'Git, GitHub, Postman, VS Code, Vite' },
];

export default function SkillsForm() {
  const dispatch = useDispatch();
  const skills = useSelector(
    (state) =>
      state.resume.currentResume?.skills || {
        languages: [],
        frameworks: [],
        databases: [],
        tools: [],
      }
  );

  const handleChange = (key, rawText) => {
    const parsed = rawText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    dispatch(
      updateResumeField({
        field: 'skills',
        value: { ...skills, [key]: parsed },
      })
    );
  };

  return (
    <div className="space-y-3">
      <p className="text-[11px] text-zinc-500">Separate skills with commas.</p>
      {CATEGORIES.map((cat) => (
        <div key={cat.key}>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            {cat.label}
          </label>
          <input
            type="text"
            defaultValue={(skills[cat.key] || []).join(', ')}
            onBlur={(e) => handleChange(cat.key, e.target.value)}
            placeholder={cat.placeholder}
            className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:border-indigo-600 outline-none"
          />
        </div>
      ))}
    </div>
  );
}
import { useDispatch, useSelector } from 'react-redux';
import { Check } from 'lucide-react';
import { updateResumeField } from '../../features/resume/resumeSlice';

const TEMPLATES = [
  { id: 'fresher', name: 'Fresher Resume', desc: 'Clean student-first layout' },
  { id: 'minimal-ats', name: 'Minimal ATS', desc: 'Strict single-column parseability' },
  { id: 'developer', name: 'Software Developer', desc: 'Tech stack & repo focused' },
  { id: 'modern', name: 'Modern Professional', desc: 'Colored banner header' },
  { id: 'experienced', name: 'Experienced Pro', desc: 'Split contact executive header' },
];

const COLORS = [
  { label: 'Indigo', value: '#4F46E5' },
  { label: 'Slate', value: '#0F172A' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Royal Blue', value: '#2563EB' },
  { label: 'Violet', value: '#7C3AED' },
  { label: 'Rose', value: '#E11D48' },
];

const FONTS = [
  { label: 'Inter (Modern Sans)', value: 'Inter, sans-serif' },
  { label: 'Plus Jakarta Sans', value: '"Plus Jakarta Sans", sans-serif' },
  { label: 'Georgia (Classic Serif)', value: 'Georgia, serif' },
  { label: 'Arial (Universal ATS)', value: 'Arial, sans-serif' },
];

export default function ThemeCustomizer() {
  const dispatch = useDispatch();
  const resume = useSelector((state) => state.resume.currentResume);
  const currentTemplate = resume?.template || 'fresher';
  const currentTheme = resume?.theme || { primaryColor: '#4F46E5', fontFamily: 'Inter, sans-serif' };

  return (
    <div className="space-y-6">
      {/* Template Picker */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold text-zinc-900">Choose Template</h3>
        <div className="grid grid-cols-1 gap-2">
          {TEMPLATES.map((tpl) => {
            const active = currentTemplate === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => dispatch(updateResumeField({ field: 'template', value: tpl.id }))}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all ${
                  active
                    ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600/20'
                    : 'border-zinc-200 bg-zinc-50 hover:bg-white'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-zinc-900">{tpl.name}</div>
                  <div className="text-[11px] text-zinc-500">{tpl.desc}</div>
                </div>
                {active && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent Color */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold text-zinc-900">Accent Color</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          {COLORS.map((c) => {
            const active = currentTheme.primaryColor === c.value;
            return (
              <button
                key={c.value}
                type="button"
                title={c.label}
                onClick={() =>
                  dispatch(
                    updateResumeField({
                      field: 'theme',
                      value: { ...currentTheme, primaryColor: c.value },
                    })
                  )
                }
                className={`w-7 h-7 rounded-full border-2 transition-transform ${
                  active ? 'scale-110 border-zinc-900' : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: c.value }}
              />
            );
          })}
          <input
            type="color"
            value={currentTheme.primaryColor}
            onChange={(e) =>
              dispatch(
                updateResumeField({
                  field: 'theme',
                  value: { ...currentTheme, primaryColor: e.target.value },
                })
              )
            }
            className="w-7 h-7 rounded-full cursor-pointer border border-zinc-200 p-0.5 bg-white"
            title="Custom Color"
          />
        </div>
      </div>

      {/* Font Family */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-zinc-900">Font Family</h3>
        <select
          value={currentTheme.fontFamily}
          onChange={(e) =>
            dispatch(
              updateResumeField({
                field: 'theme',
                value: { ...currentTheme, fontFamily: e.target.value },
              })
            )
          }
          className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 bg-white outline-none focus:border-indigo-600"
        >
          {FONTS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
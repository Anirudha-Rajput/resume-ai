import { ArrowUp, ArrowDown, GripVertical } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { reorderSections } from '../../features/resume/resumeSlice';

const SECTION_LABELS = {
  summary: 'Professional Summary',
  education: 'Education',
  skills: 'Technical Skills',
  projects: 'Projects',
  internships: 'Internships',
  experience: 'Work Experience',
  certifications: 'Certifications',
  achievements: 'Achievements',
};

export default function SectionOrderManager() {
  const dispatch = useDispatch();
  const order = useSelector((state) => state.resume.currentResume?.sectionOrder || []);

  const move = (index, direction) => {
    const newOrder = [...order];
    const target = index + direction;
    if (target < 0 || target >= newOrder.length) return;
    [newOrder[index], newOrder[target]] = [newOrder[target], newOrder[index]];
    dispatch(reorderSections(newOrder));
  };

  return (
    <div className="space-y-2.5">
      <p className="text-xs text-zinc-500">
        Reorder how sections appear on your resume. Freshers typically lead with Education, Skills, and Projects.
      </p>
      <div className="space-y-1.5">
        {order.map((sec, idx) => (
          <div
            key={sec}
            className="flex items-center justify-between px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-800">
              <GripVertical className="w-3.5 h-3.5 text-zinc-400" />
              <span>{SECTION_LABELS[sec] || sec}</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                className="p-1 rounded-lg text-zinc-500 hover:bg-white disabled:opacity-30"
                title="Move Up"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === order.length - 1}
                onClick={() => move(idx, 1)}
                className="p-1 rounded-lg text-zinc-500 hover:bg-white disabled:opacity-30"
                title="Move Down"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
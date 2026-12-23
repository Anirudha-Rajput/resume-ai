import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';

export default function AchievementsForm() {
  const dispatch = useDispatch();
  const achievements = useSelector((state) => state.resume.currentResume?.achievements || []);

  return (
    <div className="space-y-2">
      <label className="block text-[11px] font-semibold text-zinc-700">
        Hackathons, awards & coding profiles (one per line)
      </label>
      <textarea
        rows={4}
        value={achievements.join('\n')}
        onChange={(e) =>
          dispatch(
            updateResumeField({
              field: 'achievements',
              value: e.target.value.split('\n'),
            })
          )
        }
        placeholder="Finalist at Smart India Hackathon 2025&#10;Solved 300+ DSA problems on LeetCode"
        className="w-full px-3 py-2.5 text-xs rounded-xl border border-zinc-200 focus:border-indigo-600 outline-none resize-none leading-relaxed"
      />
    </div>
  );
}
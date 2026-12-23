import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus, Sparkles, FileText, Loader2, CheckCircle2 } from 'lucide-react';
import {
  fetchResumes,
  createResume,
  duplicateResume,
  deleteResume,
} from '../features/resume/resumeSlice';
import { calculateCompletion } from '../utils/calculateCompletion';
import AppNavbar from '../components/layout/AppNavbar';
import ResumeCard from '../components/dashboard/ResumeCard';
import QuickAITools from '../components/dashboard/QuickAITools';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { list: resumes, loading, creating } = useSelector((state) => state.resume);

  const [newModalOpen, setNewModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [template, setTemplate] = useState('fresher');

  useEffect(() => {
    dispatch(fetchResumes());
  }, [dispatch]);

  const handleCreateResume = async (e) => {
    e.preventDefault();
    const res = await dispatch(
      createResume({ title: title.trim() || 'My First Resume', template })
    );
    if (res.meta.requestStatus === 'fulfilled') {
      setNewModalOpen(false);
      setTitle('');
      navigate(`/editor/${res.payload._id}`);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this resume permanently?')) {
      dispatch(deleteResume(id));
    }
  };

  // Focus metrics on the most recently edited resume
  const latestResume = resumes[0] || null;
  const latestCompletion = calculateCompletion(latestResume);

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome & Create Banner */}
        <section className="bg-white rounded-2xl border border-zinc-200/90 p-6 sm:p-8 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
              Welcome back, {user?.name?.split(' ')[0] || 'Builder'}
            </h1>
            <p className="text-sm text-zinc-500 max-w-xl">
              Build an ATS-friendly resume tailored for internships, campus placements, and entry-level roles.
            </p>
          </div>

          <button
            onClick={() => setNewModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            Create New Resume
          </button>
        </section>

        {/* Active Resume Progress Highlight (when user has at least 1 resume) */}
        {latestResume && (
          <section className="bg-white rounded-2xl border border-zinc-200/90 p-5 sm:p-6 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                Recently Edited • Progress Tracker
              </span>
              <h2 className="text-base font-bold text-zinc-900">
                {latestResume.title} — {latestCompletion.percentage}% Complete
              </h2>
              {latestCompletion.missing.length > 0 ? (
                <p className="text-xs text-zinc-500">
                  Next step to boost your profile:{' '}
                  <span className="font-semibold text-zinc-700">
                    {latestCompletion.missing[0]}
                  </span>
                </p>
              ) : (
                <p className="text-xs text-emerald-600 font-medium inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> All core sections completed! Ready for ATS check.
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 min-w-[240px]">
              <div className="flex-1 h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all"
                  style={{ width: `${latestCompletion.percentage}%` }}
                />
              </div>
              <button
                onClick={() => navigate(`/editor/${latestResume._id}`)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors shrink-0"
              >
                Continue Editing
              </button>
            </div>
          </section>
        )}

        {/* My Resumes Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-zinc-900">
                My Resumes ({resumes.length})
              </h2>
              <p className="text-xs text-zinc-500">
                Sorted by most recently edited
              </p>
            </div>
          </div>

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center text-zinc-400 gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
              <span className="text-xs">Loading your resumes...</span>
            </div>
          ) : resumes.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-zinc-300 p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-zinc-900">No resumes yet</h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Create your first resume in seconds. Our AI will help you turn your college projects into strong bullet points.
                </p>
              </div>
              <button
                onClick={() => setNewModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700"
              >
                <Plus className="w-4 h-4" />
                Create Your First Resume
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {resumes.map((resume) => (
                <ResumeCard
                  key={resume._id}
                  resume={resume}
                  onDuplicate={(id) => dispatch(duplicateResume(id))}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>

        {/* AI Tools Section */}
        <QuickAITools />
      </main>

      {/* Create New Resume Modal */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/40 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-md rounded-2xl border border-zinc-200 shadow-elevated p-6 space-y-5">
            <div>
              <h3 className="text-base font-bold text-zinc-900">Create New Resume</h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Give your resume a name (e.g., "SDE Intern 2027") and choose a starting layout.
              </p>
            </div>

            <form onSubmit={handleCreateResume} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Resume Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Full Stack Developer Resume"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-200 focus:border-indigo-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Starting Template
                </label>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-200 focus:border-indigo-600 outline-none bg-white"
                >
                  <option value="fresher">Fresher Resume (Best for Students)</option>
                  <option value="minimal-ats">Minimal ATS-Friendly</option>
                  <option value="developer">Software Developer</option>
                  <option value="modern">Modern Professional</option>
                  <option value="experienced">Experienced Professional</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl"
                >
                  {creating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Create & Open Editor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
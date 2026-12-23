import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchResumeById, updateResumeField, saveResume } from '../features/resume/resumeSlice';
import { useAutoSave } from '../hooks/useAutoSave';
import { ArrowLeft, CheckCircle2, Loader2, CloudOff, Layers, Download } from 'lucide-react';
import { downloadResumePDF } from '../utils/pdfGenerator';
import PersonalInfoForm from '../components/editor/forms/PersonalInfoForm';
import SummaryForm from '../components/editor/forms/SummaryForm';
import EducationForm from '../components/editor/forms/EducationForm';
import SkillsForm from '../components/editor/forms/SkillsForm';
import ProjectsForm from '../components/editor/forms/ProjectsForm';
import ExperienceForm from '../components/editor/forms/ExperienceForm';
import InternshipsForm from '../components/editor/forms/InternshipsForm';
import CertificationsForm from '../components/editor/forms/CertificationsForm';
import AchievementsForm from '../components/editor/forms/AchievementsForm';
import SectionOrderManager from '../components/editor/SectionOrderManager';
import LivePreviewPlaceholder from '../components/editor/LivePreviewPlaceholder';
import ResumeRenderer from '../components/templates/ResumeRenderer';
import ThemeCustomizer from '../components/editor/ThemeCustomizer';
const TABS = [
  { id: 'personal', label: 'Personal' },
  { id: 'summary', label: 'Summary' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Internships' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'design', label: 'Design' },
  { id: 'order', label: 'Reorder', icon: Layers },
];

export default function EditorPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentResume, loading, saveStatus } = useSelector((state) => state.resume);
  const [activeTab, setActiveTab] = useState('personal');
  const [downloading, setDownloading] = useState(false);
  // Enable 1.5s debounced auto-save to MongoDB
  useAutoSave(1500);

  useEffect(() => {
    dispatch(fetchResumeById(id));
  }, [id, dispatch]);

  if (loading || !currentResume) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 gap-2 text-zinc-500">
        <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
        <span className="text-sm font-medium">Loading resume editor...</span>
      </div>
    );
  }
  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadResumePDF(currentResume);
    } finally {
      setDownloading(false);
    }
  };
  const renderForm = () => {
    switch (activeTab) {
      case 'personal': return <PersonalInfoForm />;
      case 'summary': return <SummaryForm />;
      case 'education': return <EducationForm />;
      case 'skills': return <SkillsForm />;
      case 'projects': return <ProjectsForm />;
      case 'internships': return <InternshipsForm />;
      case 'experience': return <ExperienceForm />;
      case 'certifications': return <CertificationsForm />;
      case 'achievements': return <AchievementsForm />;
      case 'order': return <SectionOrderManager />;
      case 'design': return <ThemeCustomizer />;
      default: return <PersonalInfoForm />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-zinc-100 overflow-hidden">
      {/* Editor Top Bar */}
      <header className="h-14 bg-white border-b border-zinc-200 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <input
            type="text"
            value={currentResume.title}
            onChange={(e) =>
              dispatch(updateResumeField({ field: 'title', value: e.target.value }))
            }
            className="text-sm font-bold text-zinc-900 bg-transparent border border-transparent hover:border-zinc-200 focus:border-indigo-500 rounded-lg px-2 py-1 outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium flex items-center gap-1.5 text-zinc-500">
            {saveStatus === 'saving' && <><Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" /> Saving...</>}
            {saveStatus === 'saved' && <><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Saved</>}
            {saveStatus === 'unsaved' && <span className="text-amber-600">Unsaved changes</span>}
            {saveStatus === 'error' && <><CloudOff className="w-3.5 h-3.5 text-red-600" /> Save failed</>}
          </span>
          <button
            onClick={() => dispatch(saveResume({ id: currentResume._id, payload: currentResume }))}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-zinc-900 hover:bg-indigo-600 transition-colors"
          >
            Save Now
          </button>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 transition-colors"
          >
            {downloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            {downloading ? 'Exporting...' : 'Download PDF'}
          </button>
        </div>
      </header>

      {/* Two-Panel Body */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Panel: Editing Form */}
        <aside className="w-full lg:w-[46%] bg-white border-r border-zinc-200 flex flex-col overflow-hidden">
          <div className="flex overflow-x-auto border-b border-zinc-200 px-2 py-2 gap-1 shrink-0">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${activeTab === t.id
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-zinc-600 hover:bg-zinc-100'
                  }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-5">{renderForm()}</div>
        </aside>

        {/* Right Panel: Live Preview */}
        <main className="flex-1 overflow-y-auto p-6 bg-zinc-100">
          <ResumeRenderer resume={currentResume} />
        </main>
      </div>
    </div>
  );
}
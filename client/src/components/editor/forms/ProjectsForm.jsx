import { useState } from 'react';
import { Plus, Trash2, Sparkles, Loader2, MessageSquareCode } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateResumeField } from '../../../features/resume/resumeSlice';
import { aiService } from '../../../services/aiService';
import ProjectAssistantModal from '../ai/ProjectAssistantModal';

export default function ProjectsForm() {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.resume.currentResume?.projects || []);
  const [aiLoadingId, setAiLoadingId] = useState(null);
  const [wizardProjectId, setWizardProjectId] = useState(null);

  const addProject = () => {
    dispatch(
      updateResumeField({
        field: 'projects',
        value: [
          ...projects,
          {
            id: crypto.randomUUID(),
            name: '',
            technologies: [],
            bullets: [''],
            githubLink: '',
            liveLink: '',
          },
        ],
      })
    );
  };

  const updateProject = (id, key, val) => {
    dispatch(
      updateResumeField({
        field: 'projects',
        value: projects.map((p) => (p.id === id ? { ...p, [key]: val } : p)),
      })
    );
  };

  const removeProject = (id) => {
    dispatch(
      updateResumeField({
        field: 'projects',
        value: projects.filter((p) => p.id !== id),
      })
    );
  };

  const handleAIBullets = async (proj) => {
    const rawDescription = (proj.bullets || []).join(' ').trim();
    if (rawDescription.length < 10) {
      alert('Write a rough sentence in the Description box first, or use the Wizard button.');
      return;
    }
    setAiLoadingId(proj.id);
    try {
      const data = await aiService.generateProjectBullets({
        name: proj.name,
        technologies: proj.technologies,
        rawDescription,
      });
      if (data.bullets?.length) updateProject(proj.id, 'bullets', data.bullets);
    } catch (err) {
      alert(err.response?.data?.message || 'AI generation failed.');
    } finally {
      setAiLoadingId(null);
    }
  };

  return (
    <div className="space-y-3">
      {projects.map((proj, index) => (
        <div key={proj.id} className="p-3.5 bg-zinc-50 border border-zinc-200 rounded-xl space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-600">Project #{index + 1}</span>
            <div className="flex items-center gap-1.5">
              {/* 👇 Yahan lagane hain dono buttons */}
              <button
                type="button"
                onClick={() => setWizardProjectId(proj.id)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200"
              >
                <MessageSquareCode className="w-3 h-3" />
                Wizard
              </button>
              <button
                type="button"
                disabled={aiLoadingId === proj.id}
                onClick={() => handleAIBullets(proj)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 disabled:opacity-60"
              >
                {aiLoadingId === proj.id ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Sparkles className="w-3 h-3" />
                )}
                AI Bullets
              </button>
              <button
                type="button"
                onClick={() => removeProject(proj.id)}
                className="p-1 text-zinc-400 hover:text-red-600"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <input
            placeholder="Project Name (e.g., Govt Scheme Tracking System)"
            value={proj.name}
            onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
          />

          <input
            placeholder="Technologies (comma-separated: React, Node.js, MongoDB)"
            defaultValue={(proj.technologies || []).join(', ')}
            onBlur={(e) =>
              updateProject(
                proj.id,
                'technologies',
                e.target.value
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean)
              )
            }
            className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              placeholder="GitHub Link"
              value={proj.githubLink}
              onChange={(e) => updateProject(proj.id, 'githubLink', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
            />
            <input
              placeholder="Live Demo Link"
              value={proj.liveLink}
              onChange={(e) => updateProject(proj.id, 'liveLink', e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-zinc-500 mb-1">
              Description Bullets (one per line)
            </label>
            <textarea
              rows={3}
              value={(proj.bullets || []).join('\n')}
              onChange={(e) =>
                updateProject(proj.id, 'bullets', e.target.value.split('\n'))
              }
              placeholder="Built REST APIs using Express and MongoDB...&#10;Implemented JWT authentication and protected routes..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white outline-none focus:border-indigo-600 resize-none"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addProject}
        className="w-full py-2 rounded-xl border border-dashed border-zinc-300 text-xs font-semibold text-zinc-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Project
      </button>

      {/* 👇 Guided Assistant Modal */}
      <ProjectAssistantModal
        isOpen={Boolean(wizardProjectId)}
        onClose={() => setWizardProjectId(null)}
        onApplyBullets={(bullets) => {
          if (wizardProjectId) updateProject(wizardProjectId, 'bullets', bullets);
        }}
      />
    </div>
  );
}
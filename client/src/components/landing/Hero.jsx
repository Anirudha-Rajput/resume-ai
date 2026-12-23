import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white bg-dot-grid border-b border-zinc-200/80">
      {/* Subtle top radial glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-96 bg-gradient-to-b from-indigo-50/80 via-white/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Built for College Students, Freshers & Entry-Level Talent</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-zinc-900 leading-[1.12]">
              Build Your First Professional Resume with{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                AI.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Turn college projects, internships, and coursework into an ATS-friendly resume in minutes. Powered by Google Gemini to refine your real experience—never inventing fake metrics.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm hover:shadow transition-all"
              >
                Build My Resume
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#templates"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-zinc-700 bg-white hover:bg-zinc-50 border border-zinc-200 rounded-xl shadow-soft transition-all"
              >
                Explore Templates
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Zero-Hallucination AI Guardrails
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-indigo-600" />
                True Selectable-Text ATS PDF
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-violet-600" />
                5 Recruiter-Tested Templates
              </span>
            </div>
          </div>

          {/* Right Product Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-zinc-200/90 shadow-elevated p-5 sm:p-6 space-y-5">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                  <span className="ml-2 text-xs font-medium text-zinc-400">
                    AI Project Assistant
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  ATS Score: 92/100
                </span>
              </div>

              {/* Raw Student Input */}
              <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 p-3.5 space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Your Rough Project Notes
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  "Made a library management website using React, Node and MongoDB. Students can search books and issue them. Added admin login too."
                </p>
              </div>

              {/* AI Transformation Indicator */}
              <div className="flex items-center gap-2 text-xs font-medium text-indigo-600">
                <div className="h-px flex-1 bg-indigo-100" />
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-100">
                  <Sparkles className="w-3 h-3" /> Enhanced with Gemini AI
                </span>
                <div className="h-px flex-1 bg-indigo-100" />
              </div>

              {/* Polished Resume Output */}
              <div className="rounded-xl bg-white border border-indigo-100 p-4 space-y-2.5 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-zinc-900">
                    Campus Library Management System
                  </span>
                  <span className="text-[11px] font-medium text-indigo-600">
                    React • Node.js • MongoDB
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-700 list-disc pl-4 leading-relaxed">
                  <li>
                    Developed a full-stack library portal enabling students to search catalog availability and request book issuances online.
                  </li>
                  <li>
                    Implemented role-based authentication separating student borrowing workflows from administrator inventory controls.
                  </li>
                  <li>
                    Designed RESTful APIs with Express and MongoDB to track due dates, active loans, and catalog updates.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
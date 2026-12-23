import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Logo size="sm" />
            <p className="text-sm text-zinc-500 max-w-sm leading-relaxed">
              Your first resume, made smarter. Built for college students, freshers, and entry-level job seekers to turn academic projects into ATS-ready resumes without AI hallucinations.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 mb-3">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#features" className="hover:text-zinc-900">AI Writing Assistant</a></li>
              <li><a href="#templates" className="hover:text-zinc-900">ATS Templates</a></li>
              <li><a href="#how-it-works" className="hover:text-zinc-900">Job Description Matcher</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 mb-3">
              Get Started
            </h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><Link to="/register" className="hover:text-zinc-900">Create Account</Link></li>
              <li><Link to="/login" className="hover:text-zinc-900">Sign In</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} ResumeAI. All rights reserved.</p>
          <p>Zero-Hallucination AI • ATS-Compliant PDF Export</p>
        </div>
      </div>
    </footer>
  );
}
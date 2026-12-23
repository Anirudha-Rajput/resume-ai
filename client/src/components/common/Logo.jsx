import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm group-hover:shadow transition-all">
        <Sparkles className={iconSize} />
      </div>
      <span className={`font-display font-bold tracking-tight text-zinc-900 ${textSize}`}>
        Resume<span className="text-indigo-600">AI</span>
      </span>
    </Link>
  );
}
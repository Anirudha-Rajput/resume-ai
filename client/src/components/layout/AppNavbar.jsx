import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut, User, LayoutDashboard, FileSearch, Target } from 'lucide-react';
import { logoutUser } from '../../features/auth/authSlice';
import Logo from '../common/Logo';
import ProfileModal from '../dashboard/ProfileModal';

export default function AppNavbar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    // { label: 'ATS Checker', to: '/ats-checker', icon: FileSearch },
    // { label: 'Job Matcher', to: '/job-matcher', icon: Target },
  ];

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U';

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Logo />
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setProfileOpen(true)}
              className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 transition-colors"
              title="Profile Settings"
            >
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-[11px] font-bold flex items-center justify-center">
                  {initials}
                </span>
              )}
              <span className="hidden sm:inline text-xs font-semibold text-zinc-700">
                {user?.name}
              </span>
              <User className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            <button
              onClick={() => dispatch(logoutUser())}
              className="p-2 rounded-xl text-zinc-500 hover:text-red-600 hover:bg-red-50 transition-colors"
              title="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <ProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
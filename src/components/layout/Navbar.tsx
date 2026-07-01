import { NavLink, useNavigate } from 'react-router-dom';
import { LogIn, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

export function Navbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'text-ink bg-surface' : 'text-muted hover:text-ink hover:bg-surface/60'
    }`;

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-border bg-bg/90 backdrop-blur flex items-center px-4 gap-4">
      <NavLink to="/problems" className="flex items-center gap-2 shrink-0">
        <img src="/logo.svg" alt="CodeForge logo" className="h-7 w-7 rounded" />
        <span className="font-display font-bold text-ink text-lg tracking-tight">CodeForge</span>
      </NavLink>

      <nav className="flex items-center gap-1">
        <NavLink to="/problems" className={linkClass}>Problems</NavLink>
        <NavLink to="/leaderboard" className={linkClass}>Leaderboard</NavLink>
        {user && <NavLink to="/profile" className={linkClass}>Profile</NavLink>}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        {user ? (
          <>
            <span className="text-sm text-muted hidden sm:inline">{user.name}</span>
            <Button
              variant="ghost"
              onClick={() => {
                logout();
                navigate('/problems');
              }}
            >
              <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
            </Button>
          </>
        ) : (
          <Button variant="ghost" onClick={() => navigate('/login')}>
            <LogIn size={16} /> Login
          </Button>
        )}
      </div>
    </header>
  );
}

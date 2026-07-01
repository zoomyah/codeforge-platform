import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, Flame } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';

export function Login() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }
    login(email.trim(), password);
    navigate('/problems');
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-success/10 border border-success/30 mb-3">
            <Flame size={22} className="text-success" />
          </div>
          <h1 className="font-display text-2xl font-bold text-ink">Welcome back</h1>
          <p className="text-muted text-sm mt-1">
            Log in to track your progress and points.
          </p>
        </div>

        <form onSubmit={submit} className="panel p-5 space-y-4">
          <label className="block">
            <span className="text-xs text-muted font-medium">Email</span>
            <div className="relative mt-1">
              <Mail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@codeforge.dev"
                className="input w-full pl-9"
                autoComplete="email"
              />
            </div>
          </label>

          <label className="block">
            <span className="text-xs text-muted font-medium">Password</span>
            <div className="relative mt-1">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input w-full pl-9"
                autoComplete="current-password"
              />
            </div>
          </label>

          {error && <p className="text-danger text-xs">{error}</p>}

          <Button variant="success" className="w-full justify-center" onClick={submit as React.MouseEventHandler}>
            <LogIn size={16} /> Login
          </Button>

          <p className="text-center text-xs text-muted">
            Demo auth — any email/password works.{' '}
            <Link to="/register" className="text-info hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, Flame } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';

export function Register() {
  const register = useAuthStore((s) => s.register);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    register(name.trim(), email.trim(), password);
    navigate('/problems');
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-submit/10 border border-submit/30 mb-3">
            <Flame size={22} className="text-submit" />
          </div>
          <h1 className="font-display text-2xl font-bold text-ink">Create account</h1>
          <p className="text-muted text-sm mt-1">
            Join CodeForge and start solving.
          </p>
        </div>

        <form onSubmit={submit} className="panel p-5 space-y-4">
          <label className="block">
            <span className="text-xs text-muted font-medium">Display name</span>
            <div className="relative mt-1">
              <User
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your_handle"
                className="input w-full pl-9"
                autoComplete="username"
              />
            </div>
          </label>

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
                autoComplete="new-password"
              />
            </div>
          </label>

          {error && <p className="text-danger text-xs">{error}</p>}

          <Button variant="submit" className="w-full justify-center" onClick={submit as React.MouseEventHandler}>
            <UserPlus size={16} /> Create account
          </Button>

          <p className="text-center text-xs text-muted">
            Demo auth — no real account is created.{' '}
            <Link to="/login" className="text-info hover:underline">
              Already have an account?
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

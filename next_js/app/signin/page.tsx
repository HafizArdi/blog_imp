'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuth } from '@/lib/auth';

export default function SignIn() {
  const router = useRouter();
  const setToken = useAuth((s) => s.setToken);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setSubmitting(true);
    try {
      const res = await api.post('/login', { email, password });
      const token = res.data?.token as string;
      if (!token) throw new Error('Token tidak ditemukan');
      localStorage.setItem('token', token);
      setToken(token);
      router.push('/');
    } catch (e: any) {
      setErr(e?.response?.data?.message ?? 'Gagal masuk. Periksa email/password.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Sign In</h1>

      <form onSubmit={submit} className="space-y-3">
        <input
          className="input input-bordered w-full"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoFocus
        />
        <input
          className="input input-bordered w-full"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {err && <div className="alert alert-error text-sm">{err}</div>}

        <button className={`btn btn-primary w-full ${submitting ? 'btn-disabled' : ''}`} type="submit">
          {submitting ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}

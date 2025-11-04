'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import api from '@/lib/api';

export default function NavBar() {
  // Hydration gate
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  // Auth store
  const token = useAuth((s) => s.token);
  const setToken = useAuth((s) => s.setToken);

  useEffect(() => {
    if (!hydrated) return;
    const t = localStorage.getItem('token');
    setToken(t);
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'token') setToken(e.newValue);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [hydrated, setToken]);

  async function handleLogout() {
    try { await api.post('/logout'); } catch {}
    localStorage.removeItem('token');
    setToken(null);
    window.location.href = '/signin';
  }


  if (!hydrated) {
    return (
      <div className="navbar bg-base-100 shadow" suppressHydrationWarning>
        <div className="flex-1">
          <Link href="/" className="btn btn-ghost text-xl">Posts</Link>
        </div>
        <div className="flex-none gap-2">
          <Link href="/signin" className="btn btn-ghost btn-sm">Sign In</Link>
          <Link href="/signup" className="btn btn-ghost btn-sm">Sign Up</Link>
        </div>
      </div>
    );
  }

  const authed = !!token;

  return (
    <div className="navbar bg-base-100 shadow">
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl">Posts</Link>
      </div>
      <div className="flex-none gap-2">
        {authed ? (
          <>
            <Link href="/posts/new" className="btn btn-primary btn-sm">New Post</Link>
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link href="/signin" className="btn btn-ghost btn-sm">Sign In</Link>
            <Link href="/signup" className="btn btn-ghost btn-sm">Sign Up</Link>
          </>
        )}
      </div>
    </div>
  );
}

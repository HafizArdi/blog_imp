'use client';
import { useState } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function NewPost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await api.post('/posts', { title, body });
      // redirect dengan flag sukses
      router.push('/?success=created');
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Gagal menyimpan postingan');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">Create Post</h1>
      <form onSubmit={submit} className="space-y-3">
        <input
          className="input input-bordered w-full"
          value={title}
          onChange={e=>setTitle(e.target.value)}
          placeholder="Title"
          required
        />
        <textarea
          className="textarea textarea-bordered w-full min-h-48"
          value={body}
          onChange={e=>setBody(e.target.value)}
          placeholder="Body"
          required
        />
        {error && <div className="alert alert-error">{error}</div>}
        <button className={`btn btn-primary ${submitting ? 'btn-disabled' : ''}`} type="submit">
          {submitting ? 'Saving…' : 'Create'}
        </button>
      </form>
    </div>
  );
}

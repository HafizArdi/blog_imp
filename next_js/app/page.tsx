'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import PostCard, { PostType } from '@/components/PostCard';
import PostSkeleton from '@/components/PostSkeleton';
import EmptyState from '@/components/EmptyState';

type Paginator<T> = {
  data: T[];
  current_page: number;
  last_page: number;
};

export default function Home() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');

  const searchParams = useSearchParams();
  const router = useRouter();
  const success = searchParams.get('success'); // 'created' jika dari new post

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api.get<Paginator<PostType>>(`/posts?page=${page}`).then(res => {
      if (!alive) return;
      setPosts(res.data.data);
      setLastPage(res.data.last_page);
    }).finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [page]);

  // Auto-hide alert dan bersihkan query param
  useEffect(() => {
    if (!success) return;
    const t = setTimeout(() => {
      router.replace('/'); // hapus ?success=...
    }, 2500);
    return () => clearTimeout(t);
  }, [success, router]);

  const filtered = useMemo(() => {
    if (!q.trim()) return posts;
    const s = q.trim().toLowerCase();
    return posts.filter(p =>
      p.title.toLowerCase().includes(s) ||
      p.body.toLowerCase().includes(s) ||
      (p.user?.name ?? '').toLowerCase().includes(s)
    );
  }, [q, posts]);

  return (
    <div className="space-y-6">
      {/* Alert sukses */}
      {success === 'created' && (
        <div className="alert alert-success">
          <span>Post berhasil disimpan.</span>
        </div>
      )}

      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold">All Posts</h1>
        <div className="ml-auto join">
          <input
            className="input input-bordered join-item w-56"
            placeholder="Search title, body, author…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="btn join-item" onClick={() => setQ('')}>Clear</button>
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <PostSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(p => <PostCard key={p.id} post={p} />)}
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="flex items-center justify-center gap-2">
          <div className="join">
            <button className="join-item btn" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</button>
            <button className="join-item btn">Page {page} / {lastPage}</button>
            <button className="join-item btn" disabled={page >= lastPage} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}

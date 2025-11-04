'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { useRouter, useParams } from 'next/navigation';
import type { PostType } from '@/components/PostCard';

function shortDate(iso?: string) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'long', year: 'numeric' });
}

export default function PostDetail() {
  const params = useParams();
  const id = params?.id as string;

  const [post, setPost] = useState<PostType | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api.get(`/posts/${id}`).then(res => {
      if (!alive) return;
      setPost(res.data);
    }).finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [id]);

  async function del() {
    if (!confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    router.push('/');
  }

  if (loading) return <div className="skeleton h-6 w-40" />;

  if (!post) return (
    <div className="alert">
      Post tidak ditemukan. <Link className="link ml-2" href="/">Kembali</Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Link className="btn" href="/">Back</Link>
        <Link className="btn btn-outline" href={`/posts/${post.id}/edit`}>Edit</Link>
        <button className="btn btn-error" onClick={del}>Delete</button>
      </div>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">{post.title}</h1>
              <div className="mt-1 text-sm opacity-70">
                By <span className="font-medium">{post.user?.name ?? 'Unknown'}</span> • {shortDate(post.created_at)}
              </div>
            </div>
            <div className="badge badge-outline">Post</div>
          </div>

          <div className="divider my-2" />

          <article className="prose max-w-none">
            <p className="whitespace-pre-wrap">{post.body}</p>
          </article>
        </div>
      </div>
    </div>
  );
}

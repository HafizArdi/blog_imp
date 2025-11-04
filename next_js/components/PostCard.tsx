'use client';
import Link from 'next/link';

type User = { name?: string };
export type PostType = {
  id: number;
  title: string;
  body: string;
  created_at?: string;
  user?: User;
};

function initials(name?: string) {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map(p => p[0]?.toUpperCase() ?? '').join('') || 'U';
}

function shortDate(iso?: string) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function PostCard({ post }: { post: PostType }) {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow duration-200">
      <div className="card-body">
        <div className="flex items-center gap-3">
          <div className="avatar placeholder">
            <div className="bg-neutral text-neutral-content rounded-full w-10">
              <span className="text-sm">{initials(post.user?.name)}</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-medium">{post.user?.name ?? 'Unknown'}</span>
            {post.created_at && (
              <span className="text-xs opacity-70">{shortDate(post.created_at)}</span>
            )}
          </div>
          <div className="ml-auto">
            <span className="badge badge-outline">Post</span>
          </div>
        </div>

        <h2 className="card-title mt-2">{post.title}</h2>

        <p className="line-clamp-3 opacity-90">
          {post.body}
        </p>

        <div className="card-actions justify-end mt-2">
          <Link href={`/posts/${post.id}`} className="btn btn-outline btn-sm">
            Read more
          </Link>
        </div>
      </div>
    </div>
  );
}

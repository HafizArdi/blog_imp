import Link from 'next/link';

export default function EmptyState() {
  return (
    <div className="text-center py-16 border border-dashed rounded-2xl">
      <div className="flex justify-center mb-4">
        <div className="avatar placeholder">
          <div className="bg-base-200 text-base-content rounded-full w-16">
            <span className="text-xl">📝</span>
          </div>
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-1">Belum ada postingan</h3>
      <p className="opacity-70 mb-4">Mulai buat postingan pertamamu sekarang.</p>
      <Link href="/posts/new" className="btn btn-primary">New Post</Link>
    </div>
  );
}

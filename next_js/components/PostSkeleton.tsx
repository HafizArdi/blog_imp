export default function PostSkeleton() {
  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body">
        <div className="flex items-center gap-3">
          <div className="skeleton rounded-full w-10 h-10" />
          <div className="flex-1">
            <div className="skeleton h-3 w-32 mb-2" />
            <div className="skeleton h-2 w-24" />
          </div>
          <div className="skeleton h-6 w-12" />
        </div>
        <div className="skeleton h-5 w-2/3 mt-4" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
        <div className="flex justify-end mt-3">
          <div className="skeleton h-9 w-24" />
        </div>
      </div>
    </div>
  );
}

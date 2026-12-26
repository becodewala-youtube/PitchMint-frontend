const DashboardSkeleton = () => {
  return (
    <div role="status" aria-busy="true" aria-label="Loading dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0a0a0a] border border-white/10 animate-pulse" />
          <div className="space-y-2">
            <div className="h-7 w-64 bg-white/[0.08] rounded-lg animate-pulse" />
            <div className="h-4 w-48 bg-white/[0.05] rounded-lg animate-pulse" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-10 w-48 bg-[#0a0a0a] border border-white/10 rounded-xl animate-pulse" />
          <div className="h-10 w-36 bg-white/[0.08] rounded-xl animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] animate-pulse flex items-center justify-between gap-3"
          >
            <div className="space-y-2.5 flex-1">
              <div className="h-3 w-24 bg-white/[0.05] rounded" />
              <div className="h-7 w-16 bg-white/[0.08] rounded" />
              <div className="h-3 w-28 bg-white/[0.04] rounded" />
            </div>
            <div className="w-20 h-11 rounded-lg bg-white/[0.04]" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 h-80 animate-pulse" />
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 h-44 animate-pulse" />
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 h-32 animate-pulse" />
        </div>
      </div>

      <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/10 flex justify-between items-center">
          <div className="h-5 w-36 bg-white/[0.08] rounded animate-pulse" />
          <div className="h-8 w-48 bg-white/[0.06] rounded-xl animate-pulse" />
        </div>
        <div className="p-6 space-y-4">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="h-4 flex-1 bg-white/[0.06] rounded animate-pulse" />
              <div className="h-6 w-28 bg-white/[0.05] rounded animate-pulse" />
              <div className="h-6 w-14 bg-white/[0.08] rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;

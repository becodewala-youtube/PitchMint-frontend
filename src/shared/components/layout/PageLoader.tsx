const PageLoader = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Loading"
    className="flex items-center justify-center min-h-[60vh] bg-transparent"
  >
    <div className="relative flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-white/10 border-t-[#7c3aed] rounded-full animate-spin" />
    </div>
    <span className="sr-only">Loading...</span>
  </div>
);

export default PageLoader;

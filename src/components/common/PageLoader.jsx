export default function PageLoader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 py-16" role="status">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-pine-100 border-t-pine-600" />
      <p className="text-sm text-ink-soft">{label}</p>
    </div>
  );
}

export default function StatCard({ label, value, icon: Icon, tone = "pine", hint }) {
  const tones = {
    pine: "bg-pine-100 text-pine-700",
    gold: "bg-turmeric-100 text-turmeric-600",
    red: "bg-chili-100 text-chili-600",
    sky: "bg-sky-100 text-sky-700",
  };
  return (
    <div className="card flex items-center gap-4 p-5">
      {Icon && (
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon className="h-6 w-6" />
        </span>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm text-ink-soft">{label}</p>
        <p className="truncate font-display text-2xl font-bold text-pine-900">{value}</p>
        {hint && <p className="truncate text-xs text-ink-faint">{hint}</p>}
      </div>
    </div>
  );
}

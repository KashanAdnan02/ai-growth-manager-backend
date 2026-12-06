const barTones = {
  primary: "bg-primary",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
};

function ProgressBar({ value = 0, max = 100, tone = "primary" }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
      <div
        className={`h-full rounded-full transition-all duration-300 ${barTones[tone] || barTones.primary}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default ProgressBar;

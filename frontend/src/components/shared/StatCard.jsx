import Badge from "../ui/Badge";

function StatCard({ label, value, delta, deltaTone = "success", helper }) {
  return (
    <div className="rounded-xl border border-border bg-background p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-slate-500">{label}</span>
        {delta && <Badge variant={deltaTone}>{delta}</Badge>}
      </div>
      <div className="mt-2 text-[28px] leading-tight font-bold tracking-tight text-slate-900 tabular-nums">
        {value}
      </div>
      {helper && <p className="mt-1.5 text-xs text-slate-500">{helper}</p>}
    </div>
  );
}

export default StatCard;

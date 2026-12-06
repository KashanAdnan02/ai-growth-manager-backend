const badgeVariants = {
  neutral: "bg-slate-100 text-slate-700",
  info: "bg-indigo-50 text-primary",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
};

function Badge({ children, variant = "neutral", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${badgeVariants[variant] || badgeVariants.neutral} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;

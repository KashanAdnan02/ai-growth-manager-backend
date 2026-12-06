const cardVariants = {
  default: "bg-background border-border text-slate-900",
  danger: "bg-background border-red-200 text-slate-900",
  dark: "bg-slate-950 border-slate-800 text-white",
};

function Card({
  title,
  subtitle,
  actions,
  footer,
  variant = "default",
  children,
  className = "",
}) {
  return (
    <section className={`rounded-xl border shadow-xs ${cardVariants[variant] || cardVariants.default} ${className}`}>
      {(title || subtitle || actions) && (
        <div
          className={`flex items-start justify-between gap-4 border-b px-5 py-4 ${
            variant === "dark" ? "border-white/10" : "border-border"
          }`}
        >
          <div>
            {title && (
              <h3
                className={`text-[15px] font-semibold tracking-tight ${
                  variant === "danger"
                    ? "text-red-700"
                    : variant === "dark"
                    ? "text-white"
                    : "text-slate-900"
                }`}
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p className={`mt-0.5 text-[13px] ${variant === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}

      <div className="p-5">{children}</div>

      {footer && (
        <div className="flex items-center justify-between gap-3 rounded-b-xl border-t border-border bg-surface px-5 py-3.5">
          {footer}
        </div>
      )}
    </section>
  );
}

export default Card;

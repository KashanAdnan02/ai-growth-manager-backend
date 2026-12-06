function Textarea({ id, label, hint, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-[13px] font-medium text-slate-700">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`min-h-24 w-full rounded-md border bg-background p-3 text-[13.5px] leading-relaxed text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:ring-2 ${
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
            : "border-border focus:border-primary focus:ring-primary/15"
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
      {!error && hint && <span className="text-xs text-slate-500">{hint}</span>}
    </div>
  );
}

export default Textarea;

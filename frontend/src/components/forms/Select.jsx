function Select({ id, label, options = [], hint, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-[13px] font-medium text-slate-700">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`h-9.5 w-full rounded-md border bg-background px-3 text-[13.5px] text-slate-900 outline-none transition-all focus:ring-2 ${
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
            : "border-border focus:border-primary focus:ring-primary/15"
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-600">{error}</span>}
      {!error && hint && <span className="text-xs text-slate-500">{hint}</span>}
    </div>
  );
}

export default Select;

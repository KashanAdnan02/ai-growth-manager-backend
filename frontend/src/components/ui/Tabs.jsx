function Tabs({ items, activeKey, onChange, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-1 rounded-lg border border-border bg-surface p-1 ${className}`} role="tablist">
      {items.map((item) => {
        const active = activeKey === item.key;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.key)}
            className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-all ${
              active
                ? "bg-background text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;

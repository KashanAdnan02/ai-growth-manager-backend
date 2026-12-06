function Checkbox({ id, label, checked, onChange, ...props }) {
  return (
    <label htmlFor={id} className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-slate-600 select-none">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="h-4 w-4 rounded border-border accent-primary cursor-pointer"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}

export default Checkbox;

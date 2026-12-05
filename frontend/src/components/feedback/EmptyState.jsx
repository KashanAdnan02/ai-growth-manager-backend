import Icon from "../ui/Icon";

function EmptyState({ icon = "sparkles", title, description, action }) {
  return (
    <div className="rounded-xl border border-border bg-background px-6 py-12 text-center shadow-xs">
      <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-primary">
        <Icon name={icon} size={20} />
      </div>
      <h3 className="text-sm font-semibold text-text">{title}</h3>
      {description && <p className="mx-auto mt-1 max-w-md text-xs text-muted">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export default EmptyState;

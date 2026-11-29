import Badge from "../../ui/Badge/Badge.jsx";
import "./PlanCard.css";

export default function PlanCard({ title, tag, rows, className = "" }) {
  return (
    <div className={`plan-card ${className}`.trim()}>
      <div className="plan-card__head">
        <span className="plan-card__title">{title}</span>
        <span className="plan-card__tag">{tag}</span>
      </div>

      {rows.map((row) => (
        <div className="plan-card__row" key={row.id}>
          <span className="plan-card__text">
            <strong>{row.day}</strong>
            <span>{row.item}</span>
          </span>
          <Badge tone={row.tone}>{row.label}</Badge>
        </div>
      ))}
    </div>
  );
}

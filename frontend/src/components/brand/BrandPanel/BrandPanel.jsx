import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import PlanCard from "../PlanCard/PlanCard.jsx";
import { ShieldIcon } from "../../icons/index.jsx";
import { weeklyPlan } from "../../../data/weeklyPlan.js";
import "./BrandPanel.css";

export default function BrandPanel() {
  return (
    <aside className="brand-panel">
      <BrandLogo variant="light" />

      <div className="brand-panel__body">
        <p className="brand-panel__eyebrow">AI GROWTH ADVISOR</p>
        <h2 className="brand-panel__title">Grow your brand on evidence, not guesswork.</h2>
        <p className="brand-panel__sub">
          Build your profile, publish platform-native posts you approve, and learn what actually works — every week.
        </p>

        <PlanCard className="brand-panel__plan" title="This week’s plan" tag="Sample" rows={weeklyPlan} />
      </div>

      <div className="brand-panel__foot">
        <ShieldIcon />
        <span>Official OAuth only — we never ask for your social passwords.</span>
      </div>
    </aside>
  );
}

import { LogoMark } from "../../icons/index.jsx";
import "./BrandLogo.css";

/** variant: "light" (dark background par) | "dark" (white background par) */
export default function BrandLogo({ variant = "light", className = "" }) {
  return (
    <div className={`brand-logo brand-logo--${variant} ${className}`.trim()}>
      <span className="brand-logo__mark"><LogoMark /></span>
      <span className="brand-logo__text">AI Growth Manager</span>
    </div>
  );
}

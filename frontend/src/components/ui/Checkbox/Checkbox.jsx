import { CheckIcon } from "../../icons/index.jsx";
import "./Checkbox.css";

export default function Checkbox({ label, checked, onChange, name }) {
  return (
    <label className="checkbox">
      <input className="checkbox__input" type="checkbox" name={name} checked={checked} onChange={onChange} />
      <span className="checkbox__box">{checked && <CheckIcon />}</span>
      <span className="checkbox__label">{label}</span>
    </label>
  );
}

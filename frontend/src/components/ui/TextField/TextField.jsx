import "./TextField.css";

/**
 * Label + input + (optional) right-side element + error message.
 * `endAdornment` mein koi bhi element (jaise eye button) de sakte hain.
 */
export default function TextField({ id, label, error, endAdornment, className = "", ...inputProps }) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`field ${className}`.trim()}>
      <label className="field__label" htmlFor={id}>{label}</label>

      <div className="field__control">
        <input
          id={id}
          className={`field__input${endAdornment ? " field__input--has-end" : ""}${error ? " field__input--error" : ""}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          {...inputProps}
        />
        {endAdornment && <div className="field__end">{endAdornment}</div>}
      </div>

      {error && <p className="field__error" id={errorId} role="alert">{error}</p>}
    </div>
  );
}

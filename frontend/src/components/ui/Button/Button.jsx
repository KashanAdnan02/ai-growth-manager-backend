import "./Button.css";

export default function Button({ children, type = "button", loading = false, disabled, className = "", ...rest }) {
  return (
    <button
      type={type}
      className={`btn ${className}`.trim()}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}

import { useState } from "react";
import Icon from "../ui/Icon";

function Input({
  id,
  label,
  labelAction,
  hint,
  error,
  leftIcon,
  type = "text",
  className = "",
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="flex flex-col gap-1.5">
      {(label || labelAction) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={id} className="text-[13px] font-medium text-slate-700">
              {label}
            </label>
          )}
          {labelAction}
        </div>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 inline-flex text-slate-400">
            <Icon name={leftIcon} size={15} />
          </span>
        )}
        <input
          id={id}
          type={inputType}
          className={`h-9.5 w-full rounded-md border bg-background text-[13.5px] text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:ring-2 ${
            leftIcon ? "pl-9" : "pl-3"
          } ${isPassword ? "pr-9" : "pr-3"} ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
              : "border-border focus:border-primary focus:ring-primary/15"
          } ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2.5 inline-flex p-1 text-slate-400 hover:text-slate-700"
          >
            <Icon name={showPassword ? "eyeOff" : "eye"} size={15} />
          </button>
        )}
      </div>
      {error && <span className="text-xs text-red-600">{error}</span>}
      {!error && hint && <span className="text-xs text-slate-500">{hint}</span>}
    </div>
  );
}

export default Input;
